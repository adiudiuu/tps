// Mistral 5 Flash Preview (NemoChonk): 422.1B MoE / 24.1B active，GDP 线性注意力 + DSA，原生多模态，1M ctx
// 官方 2026-12-17 Preview 开源（Mistral 5 Ecosystem Open-Weight License）；HF 无 config.json，几何取 params.json
// 92 sublayers：40 GDP（M）+ 12 DSA 注意力（*）+ 36 MoE（E）+ 4 其他（-）；512 routed top-10 + 1 shared
// n_heads=32，hidden/head_dim=5632/256=22，推不出 Q 头数，显式 query_heads
// max_ctx 取 params.json 原生 max_position_embeddings=1048576
// MTP / DSpark 草稿、NVFP4 / GGUF 同几何仓不另入库
// Source: https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview/blob/main/params.json
// params.json: n_layers=92, dim=5632, n_heads=32, n_kv_heads=1, head_dim=256,
//         moe.num_experts=512, num_experts_per_tok=10, num_shared_experts=1,
//         hybrid_layer_pattern 含 40 M / 12 * / 36 E / 4 -, max_position_embeddings=1048576
// Vision (vision_encoder): 30×2048 / intermediate 6144 / 16 heads / patch=14 / image_size=1540 /
//         spatial_merge_size=2 → 55×55=3025 token；按本仓 vision_encoder 估算约 1.3B
export default {
    id: 'mistral_5_flash',
    name: 'Mistral 5 Flash Preview (422B-A24B)',
    type: 'moe',
    params: 422.1,
    active_params: 24.1,
    experts: 512,
    experts_per_token: 10,
    moe_execution: 'shared_routed',
    layers: 92,
    // 12 个 DSA 注意力 sublayer / 92；GDP 与 MoE/其他 sublayer 不占标准 KV（同 Nemotron mamba_ratio 口径）
    mamba_ratio: 12 / 92,
    query_heads: 32, // n_heads；hidden/head_dim 推不出（5632/256=22）
    kv_heads: 1,
    head_dim: 256,
    hidden_size: 5632,
    max_ctx: 1048576,
    vision_encoder_params: 1.3,
    vision_seq_tokens: 3025,
    tags: ['chat', 'reasoning', 'coding', 'vision', 'multimodal', 'multilingual', 'agentic'],
    released: '2026-12',
    links: {
        hf: 'https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview',
        ms: 'https://modelscope.cn/models/mistralai/NemoChonk-Flash-422B-A24B-Preview',
    },
}
