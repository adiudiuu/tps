// Ling-3.2-flash: 560B-A25B 原生多模态 MoE（百灵 BailingMoeV3-VL），KDA + Gated MLA
// 相对已入库 Ling-3.1-flash：同 72 层 / 560B-A25B 文本几何，本窗口公开 3.2 多模态 FP8 权重
// 72 层：63 KDA 线性层不占标准 KV + 9 MLA 全注意力（7:1，layer_group_size=8）；前 4 层 dense
// 512 routed experts top-8 + 1 shared；config 原生 ctx 262144（卡面 YaRN 宣称 1M，不取扩展值）
// Open weights: 2026-12-07（HF + ModelScope，官方 FP8 checkpoint，MIT）
// Source: https://huggingface.co/inclusionAI/Ling-3.2-flash/blob/main/config.json
// text_config: num_hidden_layers=72, hidden_size=4096, num_attention_heads=64,
//         num_key_value_heads=64, head_dim=128, kv_lora_rank=512, qk_rope_head_dim=64,
//         num_experts=512, num_experts_per_tok=8, layer_group_size=8,
//         first_k_dense_replace=4, max_position_embeddings=262144
// Vision (qwen3_moe_vit): depth=27, hidden=1152, intermediate=4304, patch=16, spatial_merge=2,
//         num_position_embeddings=2304 → 编码器约 0.4B，每图最大 2304/2² = 576 视觉 token
export default {
    id: 'ling3_2_flash',
    name: 'Ling-3.2-flash (560B-A25B)',
    type: 'moe',
    params: 560,
    active_params: 25,
    experts: 512,
    experts_per_token: 8,
    moe_execution: 'shared_routed',
    layers: 72,
    linear_attention_layers: 63, // KDA 线性层，不计标准 KV cache
    local_layers: 63,
    sliding_window: 0,
    // 9 层 Gated MLA：每 token 每层缓存 kv_lora_rank(512) + qk_rope_head_dim(64) = 576，基线 2 × 64 × 128 = 16384
    mla_ratio: 0.0352, // 576 / 16384
    query_heads: 64, // num_attention_heads；hidden/head_dim 推不出（4096/128=32）
    kv_heads: 64,
    head_dim: 128,
    hidden_size: 4096,
    max_ctx: 262144,
    vision_encoder_params: 0.4,
    vision_seq_tokens: 576,
    tags: ['chat', 'multilingual', 'coding', 'reasoning', 'vision', 'multimodal', 'agentic'],
    released: '2026-12',
    links: {
        hf: 'https://huggingface.co/inclusionAI/Ling-3.2-flash',
        ms: 'https://modelscope.cn/models/inclusionAI/Ling-3.2-flash',
    },
}
