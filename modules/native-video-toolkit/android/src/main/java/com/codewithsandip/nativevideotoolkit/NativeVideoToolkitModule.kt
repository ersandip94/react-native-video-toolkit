package com.codewithsandip.nativevideotoolkit

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class NativeVideoToolkitModule : Module() {
    override fun definition() = ModuleDefinition {
        Name("NativeVideoToolkit")

        AsyncFunction("trimVideoAsync") { options: TrimVideoOptions ->
            NVTVideoTrimmer.trim(options)
        }

        AsyncFunction("generateThumbnailAsync") { options: ThumbnailOptions ->
            NVTThumbnailGenerator.generate(options)
        }

        AsyncFunction("generateThumbnailStripAsync") { options: ThumbnailStripOptions ->
            NVTThumbnailGenerator.generateStrip(options)
        }

        AsyncFunction("transcodeVideoAsync") { options: TranscodeVideoOptions ->
            NVTTranscoder.transcode(options)
        }
    }
}