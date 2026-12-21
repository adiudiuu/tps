// Nemotron-Labs Cascade-3 30B-A3B: NVIDIA 开源 hybrid MoE，后训练自 Nemotron 3 Nano 基座
// 官方 2026-12-18 发布（OpenMDW-1.1）；52 blocks：23 Mamba + 23 MoE + 6 attention
// 128 routed experts top-6 + 1 shared；hidden=2688，Q 头 32 / KV 头 2，head_dim=128
// 相对已入库 Cascade 2（另一套 32 层几何）：本条与 Nano / Lightning 同 hybrid 几何
// max_ctx 取 config 原生 max_position_embeddings=1048576
// Source: https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B/blob/main/config.json
// Config: num_hidden_layers=52, hidden_size=2688, num_attention_heads=32,
//         num_key_value_heads=2, head_dim=128, n_routed_experts=128,
//         num_experts_per_tok=6, n_shared_experts=1,
//         hybrid_override_pattern=MEMEM*EMEMEM*EMEMEM*EMEMEM*EMEMEM*EMEMEMEM*EMEMEMEME,
//         max_position_embeddings=1048576
// ModelScope 官方 nvidia 仓 markdown 404，不填社区镜像 nv-community
export default {
    id: 'nemotron_cascade_3_30b',
    name: 'Nemotron-Labs Cascade 3 (30B-A3B)',
    type: 'moe',
    params: 31.6,
    active_params: 3.2,
    experts: 128,
    experts_per_token: 6,
    moe_execution: 'shared_routed',
    layers: 52,
    // 6 attention blocks among 52 interleaved Mamba-2 / MoE / attention blocks
    mamba_ratio: 6 / 52,
    query_heads: 32, // num_attention_heads；hidden/head_dim 推不出（2688/128=21）
    kv_heads: 2,
    head_dim: 128,
    hidden_size: 2688,
    max_ctx: 1048576,
    tags: ['chat', 'reasoning', 'coding', 'agentic'],
    released: '2026-12',
    links: {
        hf: 'https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B',
    },
}
