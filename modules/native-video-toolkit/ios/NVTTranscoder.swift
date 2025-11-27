import AVFoundation

struct NVTTranscoder {
    static func presetName(for preset: VideoPreset?) -> String {
        switch preset {
        case .veryLow:
            return AVAssetExportPresetLowQuality
        case .low:
            return AVAssetExportPresetMediumQuality
        case .medium:
            return AVAssetExportPreset1280x720
        case .high, .none:
            return AVAssetExportPresetHighestQuality
        }
    }
    
    static func transcode(options: TranscodeVideoOptions) async throws -> VideoInfo {
        let inputPath = options.input.replacingOccurrences(of: "file://", with: "")
        let inputUrl = URL(fileURLWithPath: inputPath)
        
        let asset = AVURLAsset(url: inputUrl)
        let durationSeconds = CMTimeGetSeconds(asset.duration)
        guard durationSeconds.isFinite else {
            throw NVTError.invalidDuration
        }
        
        let outputUrl: URL = {
            if let provided = options.output {
                let cleaned = provided.replacingOccurrences(of: "file://", with: "")
                return URL(fileURLWithPath: cleaned)
            } else {
                let tmp = FileManager.default.temporaryDirectory
                let name = "nvt_transcode_\(UUID().uuidString).mp4"
                return tmp.appendingPathComponent(name)
            }
        }()
        
        try? FileManager.default.removeItem(at: outputUrl)
        
        let presetName = presetName(for: options.preset)
        
        guard let exportSession = AVAssetExportSession(
            asset: asset,
            presetName: presetName
        ) else {
            throw NVTError.exportFailed("Unable to create AVAssetExportSession for preset \(presetName)")
        }
        
        exportSession.outputURL = outputUrl
        exportSession.outputFileType = .mp4
        
        // You could apply targetWidth/targetHeight by choosing a preset more intelligently
        // targetBitrate would need a custom export pipeline; you can ignore it for now.
        
        try await withCheckedThrowingContinuation { (continuation: CheckedContinuation<Void, Error>) in
            exportSession.exportAsynchronously {
                switch exportSession.status {
                case .completed:
                    continuation.resume()
                case .failed, .cancelled:
                    let message = exportSession.error?.localizedDescription ?? "Export failed or cancelled"
                    continuation.resume(throwing: NVTError.exportFailed(message))
                default:
                    let message = exportSession.error?.localizedDescription ?? "Export ended in unexpected state"
                    continuation.resume(throwing: NVTError.exportFailed(message))
                }
            }
        }
        
        let outputAsset = AVURLAsset(url: outputUrl)
        let outDurationMs = Int(CMTimeGetSeconds(outputAsset.duration) * 1000.0)
        
        let attributes = (try? FileManager.default.attributesOfItem(atPath: outputUrl.path)) ?? [:]
        let sizeBytes = (attributes[.size] as? NSNumber)?.intValue ?? 0
        
        var width: Int?
        var height: Int?
        if let track = outputAsset.tracks(withMediaType: .video).first {
            let size = track.naturalSize.applying(track.preferredTransform)
            width = Int(abs(size.width))
            height = Int(abs(size.height))
        }
        
        return VideoInfo(
            path: "file://\(outputUrl.path)",
            durationMs: outDurationMs,
            sizeBytes: sizeBytes,
            width: width,
            height: height,
            videoCodec: nil,
            audioCodec: nil
        )
    }
}
