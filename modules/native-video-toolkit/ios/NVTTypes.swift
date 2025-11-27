import ExpoModulesCore

// Input from JS
struct TrimVideoOptions: Record {
    @Field var input: String
    @Field var output: String?
    @Field var startMs: Double
    @Field var endMs: Double
}

// Input from JS for single thumbnail
struct ThumbnailOptionsInput: Record {
    @Field var input: String
    @Field var atMs: Double
    @Field var width: Double?
    @Field var height: Double?
}

// Input from JS for strip
struct ThumbnailStripOptions: Record {
    @Field var input: String
    @Field var count: Int
    @Field var width: Double?
    @Field var height: Double?
}

enum VideoPreset: String, Enumerable {
    case veryLow
    case low
    case medium
    case high
}

// Input from JS
struct TranscodeVideoOptions: Record {
    @Field var input: String
    @Field var output: String?
    @Field var preset: VideoPreset?
    @Field var targetWidth: Double?
    @Field var targetHeight: Double?
    @Field var targetBitrate: Double?
}

// Internal Swift-only struct
struct ThumbnailOptions {
    var input: String
    var atMs: Double
    var width: Double?
    var height: Double?
    
    init(input: String, atMs: Double, width: Double?, height: Double?) {
        self.input = input
        self.atMs = atMs
        self.width = width
        self.height = height
    }
    
    init(from input: ThumbnailOptionsInput) {
        self.init(
            input: input.input,
            atMs: input.atMs,
            width: input.width,
            height: input.height
        )
    }
}

// Internal Swift-only struct
struct VideoInfo {
    let path: String
    let durationMs: Int
    let sizeBytes: Int
    let width: Int?
    let height: Int?
    let videoCodec: String?
    let audioCodec: String?
}

extension VideoInfo {
    func toDictionary() -> [String: Any] {
        [
            "path": path,
            "durationMs": durationMs,
            "sizeBytes": sizeBytes,
            "width": width as Any,
            "height": height as Any,
            "videoCodec": videoCodec as Any,
            "audioCodec": audioCodec as Any
        ]
    }
}
