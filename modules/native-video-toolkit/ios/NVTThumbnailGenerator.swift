import AVFoundation
import UIKit

struct NVTThumbnailGenerator {
    static func generate(options: ThumbnailOptions) throws -> String {
        let inputPath = options.input.replacingOccurrences(of: "file://", with: "")
        let inputUrl = URL(fileURLWithPath: inputPath)
        
        let asset = AVURLAsset(url: inputUrl)
        let generator = AVAssetImageGenerator(asset: asset)
        generator.appliesPreferredTrackTransform = true
        
        let time = CMTime(seconds: options.atMs / 1000.0, preferredTimescale: 600)
        
        var actualTime = CMTime.zero
        let cgImage = try generator.copyCGImage(at: time, actualTime: &actualTime)
        
        let image = UIImage(cgImage: cgImage)
        
        let targetSize: CGSize = {
            if let w = options.width, let h = options.height {
                return CGSize(width: w, height: h)
            } else { return image.size }
        }()
        
        let finalImage: UIImage
        if targetSize == image.size {
            finalImage = image
        } else {
            UIGraphicsBeginImageContextWithOptions(targetSize, false, 1.0)
            image.draw(in: CGRect(origin: .zero, size: targetSize))
            finalImage = UIGraphicsGetImageFromCurrentImageContext() ?? image
            UIGraphicsEndImageContext()
        }
        
        guard let data = finalImage.jpegData(compressionQuality: 0.9) else {
            throw NVTError.exportFailed("Failed to encode thumbnail")
        }
        
        let tmp = FileManager.default.temporaryDirectory
        let name = "nvt_thumb_\(UUID().uuidString).jpg"
        let outUrl = tmp.appendingPathComponent(name)
        
        try data.write(to: outUrl)
        
        return "file://\(outUrl.path)"
    }
    
    static func generateStrip(options: ThumbnailStripOptions) throws -> [String] {
        let inputPath = options.input.replacingOccurrences(of: "file://", with: "")
        let inputUrl = URL(fileURLWithPath: inputPath)
        
        let asset = AVURLAsset(url: inputUrl)
        let durationSeconds = CMTimeGetSeconds(asset.duration)
        guard durationSeconds.isFinite, durationSeconds > 0 else {
            throw NVTError.invalidDuration
        }
        
        let width = options.width
        let height = options.height
        
        var paths: [String] = []
        let count = max(1, options.count)
        
        for index in 0..<count {
            let ratio = Double(index) / Double(max(count - 1, 1))
            let atSeconds = durationSeconds * ratio
            let thumbOptions = ThumbnailOptions(
                input: options.input,
                atMs: atSeconds * 1000.0,
                width: width,
                height: height
            )
            let path = try generate(options: thumbOptions)
            paths.append(path)
        }
        
        return paths
    }
}
