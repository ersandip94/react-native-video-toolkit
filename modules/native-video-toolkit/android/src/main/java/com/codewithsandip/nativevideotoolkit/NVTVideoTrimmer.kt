package com.codewithsandip.nativevideotoolkit

import android.media.MediaCodec
import android.media.MediaExtractor
import android.media.MediaFormat
import android.media.MediaMetadataRetriever
import android.media.MediaMuxer
import java.io.File

object NVTVideoTrimmer {

    fun trim(options: TrimVideoOptions): VideoInfo {
        val inputPath = options.input.removePrefix("file://")
        val inputFile = File(inputPath)
        require(inputFile.exists()) { "Input file does not exist: $inputPath" }

        val startUs = (options.startMs * 1000.0).toLong().coerceAtLeast(0L)
        val endUs = (options.endMs * 1000.0).toLong()

        val outputPath = options.output?.removePrefix("file://")
            ?: run {
                val name = "nvt_trim_${java.util.UUID.randomUUID()}.mp4"
                File(inputFile.parentFile ?: inputFile.parentFile, name).absolutePath
            }

        val outputFile = File(outputPath)
        if (outputFile.exists()) {
            outputFile.delete()
        }

        val extractor = MediaExtractor()
        extractor.setDataSource(inputPath)

        val trackCount = extractor.trackCount
        var videoTrackIndex = -1
        var audioTrackIndex = -1
        var videoMuxerTrack = -1
        var audioMuxerTrack = -1

        val muxer = MediaMuxer(outputPath, MediaMuxer.OutputFormat.MUXER_OUTPUT_MPEG_4)

        for (i in 0 until trackCount) {
            val format = extractor.getTrackFormat(i)
            val mime = format.getString(MediaFormat.KEY_MIME) ?: continue
            if (mime.startsWith("video/") && videoTrackIndex == -1) {
                videoTrackIndex = i
                videoMuxerTrack = muxer.addTrack(format)
            } else if (mime.startsWith("audio/") && audioTrackIndex == -1) {
                audioTrackIndex = i
                audioMuxerTrack = muxer.addTrack(format)
            }
        }

        muxer.start()

        val bufferSize = 1 * 1024 * 1024
        val byteBuffer = java.nio.ByteBuffer.allocate(bufferSize)
        val bufferInfo = MediaCodec.BufferInfo()

        fun copyTrack(trackIndex: Int, muxerTrack: Int) {
            if (trackIndex < 0 || muxerTrack < 0) return

            extractor.selectTrack(trackIndex)
            extractor.seekTo(startUs, MediaExtractor.SEEK_TO_PREVIOUS_SYNC)

            while (true) {
                bufferInfo.offset = 0
                bufferInfo.size = extractor.readSampleData(byteBuffer, 0)
                if (bufferInfo.size < 0) {
                    bufferInfo.size = 0
                    break
                }

                val sampleTime = extractor.sampleTime
                if (sampleTime < 0) break

                if (sampleTime > endUs) break

                bufferInfo.presentationTimeUs = sampleTime

                val sampleFlags = extractor.sampleFlags
                var flags = 0

                if (sampleFlags and MediaExtractor.SAMPLE_FLAG_SYNC != 0) {
                    // treat as key frame / sync frame
                    flags = flags or MediaCodec.BUFFER_FLAG_KEY_FRAME
                }
                if (sampleFlags and MediaExtractor.SAMPLE_FLAG_PARTIAL_FRAME != 0) {
                    flags = flags or MediaCodec.BUFFER_FLAG_PARTIAL_FRAME
                }

                bufferInfo.flags = flags

                muxer.writeSampleData(muxerTrack, byteBuffer, bufferInfo)
                extractor.advance()
            }

            extractor.unselectTrack(trackIndex)
        }

        copyTrack(videoTrackIndex, videoMuxerTrack)
        copyTrack(audioTrackIndex, audioMuxerTrack)

        muxer.stop()
        muxer.release()
        extractor.release()

        return buildVideoInfo(outputFile)
    }

    private fun buildVideoInfo(file: File): VideoInfo {
        val retriever = MediaMetadataRetriever()
        retriever.setDataSource(file.absolutePath)

        val durationMs =
            retriever.extractMetadata(MediaMetadataRetriever.METADATA_KEY_DURATION)?.toIntOrNull()
                ?: 0
        val width = retriever.extractMetadata(MediaMetadataRetriever.METADATA_KEY_VIDEO_WIDTH)
            ?.toIntOrNull()
        val height = retriever.extractMetadata(MediaMetadataRetriever.METADATA_KEY_VIDEO_HEIGHT)
            ?.toIntOrNull()
        retriever.release()
        val (videoCodec, audioCodec) = NVTMetadata.getCodecs("file://${file.absolutePath}")

        return VideoInfo(
            path = "file://${file.absolutePath}",
            durationMs = durationMs,
            sizeBytes = file.length(),
            width = width,
            height = height,
            videoCodec = videoCodec,
            audioCodec = audioCodec
        )
    }
}