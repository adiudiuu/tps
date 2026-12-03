// Amazon Ergo: 1.1T MoE / 55B active, GQA + SWA/global hybrid, 1M context
// Amazon Frontier Model Research 官方 2026-12-01 开源通用文本 MoE（软件工程 / agentic）
// 仓创建 2026-11-23；BUN-87 窗口内权重尚未公开，本窗口 lastModified 解禁
// 64 层：第 1 层 dense FFN + 63 层 MoE；256 routed experts top-8 + 1 shared
// 注意力：global_attention_every_n_layers=4 → 16 全局 + 48 局部滑动窗（window=512）
// 官方默认仓为原生 MXFP4（同 Kimi K3.1 Pro / Inkling 2 Small 口径）；BF16 / MXFP8 同几何不单独入库
// DSpark 5 层草稿不入库
// Source: https://huggingface.co/Amazon-FMR/Ergo/blob/main/config.json
// Config: num_hidden_layers=64, hidden_size=8192, num_attention_heads=64,
//         num_key_value_heads=8, head_dim=128, num_experts=256, num_experts_per_tok=8,
//         num_dense_blocks=1, local_attention_window=512, global_attention_every_n_layers=4,
//         shared_intermediate_size=8192, max_position_embeddings=1048576
export default {
    id: 'amazon_ergo',
    name: 'Amazon Ergo (1.1T-A55B)',
    type: 'moe',
    params: 1100,
    active_params: 55,
    experts: 256,
    experts_per_token: 8,
    moe_execution: 'shared_routed',
    mla_ratio: null,
    layers: 64,
    kv_heads: 8,
    head_dim: 128,
    hidden_size: 8192,
    local_layers: 48,    // 64 − 16 全局（每 4 层 1 全局）
    sliding_window: 512,
    max_ctx: 1048576,    // config 原生 max_position_embeddings；卡面 1M
    tags: ['chat', 'coding', 'agentic', 'reasoning'],
    released: '2026-12',
    links: {
        hf: 'https://huggingface.co/Amazon-FMR/Ergo',
        ms: 'https://modelscope.cn/models/Amazon-FMR/Ergo',
    },
}
