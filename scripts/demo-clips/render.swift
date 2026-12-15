// Render an HTML demo clip to an H.264 MP4 plus a PNG poster, using only
// macOS's own WebKit and AVFoundation (no ffmpeg, no headless Chrome).
//
//   swiftc -O scripts/demo-clips/render.swift -o /tmp/render-clip
//   /tmp/render-clip scripts/demo-clips/diwali-late-joiners.html \
//                    public/blog/diwali-late-joiners-demo.mp4 \
//                    public/blog/diwali-late-joiners-demo-poster.png 10.0
//
// The page must be 390×844 CSS px and expose a global `render(t)` that draws
// the frame for t seconds — every frame is a pure function of t, so output is
// deterministic. Duration comes from <meta name="clip-duration" content="15">.
// The last argument is the time (s) used for the poster frame.

import AVFoundation
import Cocoa
import WebKit

let args = CommandLine.arguments
guard args.count >= 5 else {
    print("usage: render <clip.html> <out.mp4> <poster.png> <posterSeconds>")
    exit(2)
}
let htmlURL = URL(fileURLWithPath: args[1])
let outURL = URL(fileURLWithPath: args[2])
let posterURL = URL(fileURLWithPath: args[3])
let posterAt = Double(args[4]) ?? 0

let cssW = 390.0, cssH = 844.0
let scale = 2.0                       // render at 2x for crisp text
let fps: Int32 = 30
let pxW = Int(cssW * scale), pxH = Int(cssH * scale)

@MainActor
final class Renderer: NSObject, WKNavigationDelegate {
    let window: NSWindow
    let web: WKWebView

    override init() {
        let frame = NSRect(x: 0, y: 0, width: cssW, height: cssH)
        window = NSWindow(contentRect: frame, styleMask: [.borderless], backing: .buffered, defer: false)
        web = WKWebView(frame: frame)
        super.init()
        window.contentView = web
        window.setFrameOrigin(NSPoint(x: -10_000, y: -10_000))  // offscreen
        window.orderBack(nil)
        web.navigationDelegate = self
    }

    func start() {
        web.loadFileURL(htmlURL, allowingReadAccessTo: htmlURL.deletingLastPathComponent())
    }

    nonisolated func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        Task { @MainActor in
            do { try await self.renderAll(); exit(0) } catch { print("error:", error); exit(1) }
        }
    }

    func snapshot() async throws -> CGImage {
        let cfg = WKSnapshotConfiguration()
        cfg.rect = NSRect(x: 0, y: 0, width: cssW, height: cssH)
        cfg.snapshotWidth = NSNumber(value: Double(pxW) / NSScreen.main!.backingScaleFactor)
        let img = try await web.takeSnapshot(configuration: cfg)
        var r = NSRect(x: 0, y: 0, width: pxW, height: pxH)
        guard let cg = img.cgImage(forProposedRect: &r, context: nil, hints: nil) else {
            throw NSError(domain: "render", code: 1, userInfo: [NSLocalizedDescriptionKey: "no CGImage"])
        }
        return cg
    }

    func renderAll() async throws {
        let durStr = try await web.evaluateJavaScript(
            "document.querySelector('meta[name=clip-duration]')?.content || '12'") as? String ?? "12"
        let duration = Double(durStr) ?? 12
        let frames = Int(duration * Double(fps))

        try? FileManager.default.removeItem(at: outURL)
        let writer = try AVAssetWriter(outputURL: outURL, fileType: .mp4)
        let input = AVAssetWriterInput(mediaType: .video, outputSettings: [
            AVVideoCodecKey: AVVideoCodecType.h264,
            AVVideoWidthKey: pxW,
            AVVideoHeightKey: pxH,
            AVVideoCompressionPropertiesKey: [
                AVVideoAverageBitRateKey: 450_000,
                AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel,
                AVVideoMaxKeyFrameIntervalKey: Int(fps) * 2,
            ],
        ])
        input.expectsMediaDataInRealTime = false
        let adaptor = AVAssetWriterInputPixelBufferAdaptor(assetWriterInput: input, sourcePixelBufferAttributes: [
            kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA,
            kCVPixelBufferWidthKey as String: pxW,
            kCVPixelBufferHeightKey as String: pxH,
        ])
        writer.add(input)
        writer.startWriting()
        writer.startSession(atSourceTime: .zero)

        for i in 0..<frames {
            let t = Double(i) / Double(fps)
            _ = try await web.evaluateJavaScript("render(\(t)); 0")
            let cg = try await snapshot()
            while !input.isReadyForMoreMediaData { try await Task.sleep(nanoseconds: 2_000_000) }
            var pb: CVPixelBuffer?
            CVPixelBufferPoolCreatePixelBuffer(nil, adaptor.pixelBufferPool!, &pb)
            guard let buf = pb else { throw NSError(domain: "render", code: 2) }
            CVPixelBufferLockBaseAddress(buf, [])
            let ctx = CGContext(data: CVPixelBufferGetBaseAddress(buf), width: pxW, height: pxH,
                                bitsPerComponent: 8, bytesPerRow: CVPixelBufferGetBytesPerRow(buf),
                                space: CGColorSpaceCreateDeviceRGB(),
                                bitmapInfo: CGImageAlphaInfo.premultipliedFirst.rawValue | CGBitmapInfo.byteOrder32Little.rawValue)!
            ctx.draw(cg, in: CGRect(x: 0, y: 0, width: pxW, height: pxH))
            CVPixelBufferUnlockBaseAddress(buf, [])
            adaptor.append(buf, withPresentationTime: CMTime(value: CMTimeValue(i), timescale: fps))
            if i % Int(fps) == 0 { print("frame \(i)/\(frames)") }
        }
        input.markAsFinished()
        await writer.finishWriting()
        if writer.status != .completed { throw writer.error ?? NSError(domain: "render", code: 3) }

        // Poster frame (also used as the <video poster>).
        _ = try await web.evaluateJavaScript("render(\(posterAt)); 0")
        let poster = try await snapshot()
        let rep = NSBitmapImageRep(cgImage: poster)
        try rep.representation(using: .png, properties: [:])!.write(to: posterURL)
        print("wrote \(outURL.path) (\(frames) frames) and \(posterURL.path)")
    }
}

MainActor.assumeIsolated {
    let app = NSApplication.shared
    app.setActivationPolicy(.prohibited)
    let renderer = Renderer()
    renderer.start()
    withExtendedLifetime(renderer) { app.run() }
}
