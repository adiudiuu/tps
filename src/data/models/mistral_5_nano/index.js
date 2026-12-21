// Mistral 5 Nano Preview (NemoChonk): 95.2B MoE / 6.7B active，GDP 线性注意力 + DSA，原生多模态，1M ctx
// 官方 2026-12-17 Preview 开源（Mistral 5 Ecosystem Open-Weight License）；HF 无 config.json，几何取 params.json
// 72 sublayers：32 GDP（M）+ 8 DSA 注意力（*）+ 28 MoE（E）+ 4 其他（-）；512 routed top-10 + 1 shared
// n_heads=16，hidden/head_dim=3072/256=12，推不出 Q 头数，显式 query_heads
// max_ctx 取 params.json 原生 max_position_embeddings=1048576
// 主仓原生 MXFP4；MTP 草稿与社区量化仓不另入库
// Source: https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview/blob/main/params.json
// params.json: n_layers=72, dim=3072, n_heads=16, n_kv_heads=1, head_dim=256,
//         moe.num_experts=512, num_experts_per_tok=10, num_shared_experts=1,
//         hybrid_layer_pattern 含 32 M / 8 * / 28 E / 4 -, max_position_embeddings=1048576
// Vision (vision_encoder): 30×2048 / intermediate 6144 / 16 heads / patch=14 / image_size=1540 /
//         spatial_merge_size=2 → 55×55=3025 token；按本仓 vision_encoder 估算约 1.3B
export default {
    id: 'mistral_5_nano',
    name: 'Mistral 5 Nano Preview (95B-A7B)',
    type: 'moe',
    params: 95.2,
    active_params: 6.7,
    experts: 512,
    experts_per_token: 10,
    moe_execution: 'shared_routed',
    layers: 72,
    // 8 个 DSA 注意力 sublayer / 72；GDP 与 MoE/其他 sublayer 不占标准 KV
    mamba_ratio: 8 / 72,
    query_heads: 16, // n_heads；hidden/head_dim 推不出（3072/256=12）
    kv_heads: 1,
    head_dim: 256,
    hidden_size: 3072,
    max_ctx: 1048576,
    vision_encoder_params: 1.3,
    vision_seq_tokens: 3025,
    tags: ['chat', 'reasoning', 'coding', 'vision', 'multimodal', 'multilingual', 'agentic'],
    released: '2026-12',
    links: {
        hf: 'https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview',
        ms: 'https://modelscope.cn/models/mistralai/NemoChonk-Nano-95B-A7B-Preview',
    },
}
