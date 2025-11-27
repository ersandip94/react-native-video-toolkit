package com.codewithsandip.nativevideotoolkit

import expo.modules.kotlin.records.Field
import expo.modules.kotlin.records.Record

data class TrimVideoOptions(
    @Field val input: String,
    @Field val output: String?,
    @Field val startMs: Double,
    @Field val endMs: Double
) : Record

data class ThumbnailOptions(
    @Field val input: String,
    @Field val atMs: Double,
    @Field val width: Double?,
    @Field val height: Double?
) : Record

data class ThumbnailStripOptions(
    @Field val input: String,
    @Field val count: Int,
    @Field val width: Double?,
    @Field val height: Double?
) : Record

enum class VideoPreset {
    veryLow,
    low,
    medium,
    high
}

data class TranscodeVideoOptions(
    @Field val input: String,
    @Field val output: String?,
    @Field val preset: VideoPreset?,
    @Field val targetWidth: Double?,
    @Field val targetHeight: Double?,
    @Field val targetBitrate: Double?
) : Record

data class VideoInfo(
    @Field val path: String,
    @Field val durationMs: Int,
    @Field val sizeBytes: Long,
    @Field val width: Int?,
    @Field val height: Int?,
    @Field val videoCodec: String?,
    @Field val audioCodec: String?
) : Record