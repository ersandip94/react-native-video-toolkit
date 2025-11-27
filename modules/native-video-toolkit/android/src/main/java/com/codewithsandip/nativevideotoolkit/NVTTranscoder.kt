package com.codewithsandip.nativevideotoolkit

import java.io.File

object NVTTranscoder {

    fun transcode(options: TranscodeVideoOptions): VideoInfo {
        val inputPath = options.input.removePrefix("file://")
        val inputFile = File(inputPath)
        require(inputFile.exists()) { "Input file does not exist: $inputPath" }

        val outputPath = options.output?.removePrefix("file://")
            ?: run {
                val name = "nvt_transcode_${java.util.UUID.randomUUID()}.mp4"
                File(inputFile.parentFile ?: inputFile.parentFile, name).absolutePath
            }

        val outputFile = File(outputPath)
        if (outputFile.exists()) outputFile.delete()

        inputFile.copyTo(outputFile, overwrite = true)

        return NVTVideoTrimmer.run {
            val retrieverInfo = javaClass.getDeclaredMethod(
                "buildVideoInfo",
                File::class.java
            )
            retrieverInfo.isAccessible = true
            retrieverInfo.invoke(null, outputFile) as VideoInfo
        }
    }
}