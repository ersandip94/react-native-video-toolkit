package com.codewithsandip.nativevideotoolkit

import android.graphics.Bitmap
import android.media.MediaMetadataRetriever
import java.io.File
import java.io.FileOutputStream

object NVTThumbnailGenerator {

    fun generate(options: ThumbnailOptions): String {
        val inputPath = options.input.removePrefix("file://")
        val inputFile = File(inputPath)
        require(inputFile.exists()) { "Input file does not exist: $inputPath" }

        val retriever = MediaMetadataRetriever()
        retriever.setDataSource(inputPath)

        val timeUs = (options.atMs * 1000.0).toLong()
        val bitmap = retriever.getFrameAtTime(timeUs, MediaMetadataRetriever.OPTION_CLOSEST_SYNC)
            ?: run {
                retriever.release()
                error("Failed to retrieve frame at time $timeUs")
            }

        val targetBitmap = resizeBitmapIfNeeded(bitmap, options.width, options.height)

        val outFile = File(
            inputFile.parentFile ?: inputFile.parentFile,
            "nvt_thumb_${java.util.UUID.randomUUID()}.jpg"
        )
        FileOutputStream(outFile).use { fos ->
            targetBitmap.compress(Bitmap.CompressFormat.JPEG, 90, fos)
        }

        retriever.release()
        if (bitmap != targetBitmap) bitmap.recycle()

        return "file://${outFile.absolutePath}"
    }

    fun generateStrip(options: ThumbnailStripOptions): List<String> {
        val inputPath = options.input.removePrefix("file://")
        val inputFile = File(inputPath)
        require(inputFile.exists()) { "Input file does not exist: $inputPath" }

        val retriever = MediaMetadataRetriever()
        retriever.setDataSource(inputPath)

        val durationMs = retriever.extractMetadata(MediaMetadataRetriever.METADATA_KEY_DURATION)
            ?.toLongOrNull() ?: 0L
        require(durationMs > 0) { "Invalid video duration" }

        val paths = mutableListOf<String>()
        val count = maxOf(1, options.count)

        for (i in 0 until count) {
            val ratio = if (count == 1) 0.0 else i.toDouble() / (count - 1).toDouble()
            val atMs = (durationMs * ratio)
            val timeUs = atMs * 1000L

            val bitmap =
                retriever.getFrameAtTime(timeUs as Long, MediaMetadataRetriever.OPTION_CLOSEST_SYNC)
                    ?: continue

            val targetBitmap = resizeBitmapIfNeeded(bitmap, options.width, options.height)

            val outFile = File(
                inputFile.parentFile ?: inputFile.parentFile,
                "nvt_thumb_${java.util.UUID.randomUUID()}.jpg"
            )
            FileOutputStream(outFile).use { fos ->
                targetBitmap.compress(Bitmap.CompressFormat.JPEG, 90, fos)
            }

            if (bitmap != targetBitmap) bitmap.recycle()

            paths.add("file://${outFile.absolutePath}")
        }

        retriever.release()

        return paths
    }

    private fun resizeBitmapIfNeeded(
        bitmap: Bitmap,
        width: Double?,
        height: Double?
    ): Bitmap {
        if (width == null || height == null) return bitmap
        val targetW = width.toInt()
        val targetH = height.toInt()
        if (targetW <= 0 || targetH <= 0) return bitmap
        if (bitmap.width == targetW && bitmap.height == targetH) return bitmap

        return Bitmap.createScaledBitmap(bitmap, targetW, targetH, true)
    }
}