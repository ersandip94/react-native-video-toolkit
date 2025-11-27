import ExpoModulesCore
import AVFoundation
import UIKit

public class NativeVideoToolkitModule: Module {
    public func definition() -> ModuleDefinition {
        Name("NativeVideoToolkit")
        
        AsyncFunction("trimVideoAsync") { (options: TrimVideoOptions) async throws -> [String: Any] in
            let info = try await NVTVideoTrimmer.trim(options: options)
            return info.toDictionary()
        }
        
        AsyncFunction("generateThumbnailAsync") { (input: ThumbnailOptionsInput) throws -> String in
            let options = ThumbnailOptions(from: input)
            return try NVTThumbnailGenerator.generate(options: options)
        }
        
        AsyncFunction("generateThumbnailStripAsync") { (options: ThumbnailStripOptions) throws -> [String] in
            try NVTThumbnailGenerator.generateStrip(options: options)
        }
        
        AsyncFunction("transcodeVideoAsync") { (options: TranscodeVideoOptions) async throws -> [String: Any] in
            let info = try await NVTTranscoder.transcode(options: options)
            return info.toDictionary()
        }
    }
}
