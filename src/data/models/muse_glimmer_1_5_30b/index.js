// Muse Glimmer 1.5 30B: Meta dense VLM，同 Glimmer 1.0 几何，原生 ctx 升至 1M
// 官方 2026-12-18 开源（Apache 2.0）；仓创建 2026-12-10，权重 lastModified 2026-12-18 在本窗口公开
// 52 层 [Local×3 + Global]：39 sliding_attention（window=2048）+ 13 full_attention
// Q 头 32 / KV 头 2，hidden=6656，head_dim=128（hidden/head_dim=52，推不出 Q 头数）
// max_ctx 取 text_config 原生 max_position_embeddings=1048576（1.0 为 131072）
// INT4 / NVFP4 / GGUF / DFlash-2 assistant 草稿不另入库
// Source: https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B/blob/main/config.json
// text_config: num_hidden_layers=52, hidden_size=6656, num_attention_heads=32,
//         num_key_value_heads=2, head_dim=128, sliding_window=2048,
//         max_position_embeddings=1048576
// Vision (vision_config): ViT-G/14，50 层，hidden=1536，patch=14，merge=2；官方 ~1.8B，含在 29.6B 内
export default {
    id: 'muse_glimmer_1_5_30b',
    name: 'Muse Glimmer 1.5 30B',
    type: 'dense',
    params: 30,
    layers: 52,
    query_heads: 32, // num_attention_heads；hidden/head_dim 推不出（6656/128=52）
    kv_heads: 2,
    head_dim: 128,
    hidden_size: 6656,
    local_layers: 39,
    sliding_window: 2048,
    max_ctx: 1048576,
    vision_encoder_params: 1.8,
    vision_encoder_in_params: true, // 官方 ~29.6B 含 perception encoder
    vision_seq_tokens: 4096,
    tags: ['chat', 'reasoning', 'coding', 'vision', 'multimodal', 'agentic'],
    released: '2026-12',
    links: {
        hf: 'https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B',
        ms: 'https://modelscope.cn/models/meta-models/Muse-Glimmer-1.5-30B',
    },
}
