package com.codewithsandip.nativevideotoolkit

import android.media.MediaExtractor
import android.media.MediaFormat

object NVTMetadata {
    fun getCodecs(filePath: String): Pair<String?, String?> {
        val extractor = MediaExtractor()
        extractor.setDataSource(filePath)

        var videoCodec: String? = null
        var audioCodec: String? = null

        for (i in 0 until extractor.trackCount) {
            val format: MediaFormat = extractor.getTrackFormat(i)

            when {
                format.getString(MediaFormat.KEY_MIME)?.startsWith("video/") == true -> {
                    videoCodec = format.getString(MediaFormat.KEY_MIME)
                }

                format.getString(MediaFormat.KEY_MIME)?.startsWith("audio/") == true -> {
                    audioCodec = format.getString(MediaFormat.KEY_MIME)
                }
            }
        }

        extractor.release()
        return Pair(videoCodec, audioCodec)
    }
}