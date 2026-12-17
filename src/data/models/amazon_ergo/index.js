// Amazon Ergo: 1.1T-A55B 文本 MoE，Amazon FMR 官方 2026-12-01 开源
// 仓创建 2026-11-23，本窗口 lastModified 解禁；64 层，每 4 层 1 个全局注意力 → 48 SWA（window=512）+ 16 全局
// 256 routed experts top-8 + 1 shared；GQA 64Q/8KV，hidden=8192，head_dim=128（hidden/head_dim 与 Q 头数一致）
// 主仓为原生 MXFP4（Amazon-FMR/Ergo）；BF16 / MXFP8 同几何，不另入库；Ergo-dspark 草稿不计
// Source: https://huggingface.co/Amazon-FMR/Ergo/blob/main/config.json
// Config: num_hidden_layers=64, hidden_size=8192, num_attention_heads=64, num_key_value_heads=8,
//         head_dim=128, num_experts=256, num_experts_per_tok=8, shared_intermediate_size=8192,
//         global_attention_every_n_layers=4, local_attention_window=512,
//         max_position_embeddings=1048576, model_flavor=55b
export default {
    id: 'amazon_ergo',
    name: 'Amazon Ergo (1.1T-A55B)',
    type: 'moe',
    params: 1100,
    active_params: 55,
    experts: 256,
    experts_per_token: 8,
    moe_execution: 'shared_routed',
    layers: 64,
    kv_heads: 8,
    head_dim: 128,
    hidden_size: 8192,
    local_layers: 48, // 64 层中 48 层局部窗；每 4 层 1 层全局
    sliding_window: 512,
    max_ctx: 1048576,
    tags: ['chat', 'coding', 'reasoning', 'agentic'],
    released: '2026-12',
    links: {
        hf: 'https://huggingface.co/Amazon-FMR/Ergo',
        ms: 'https://modelscope.cn/models/Amazon-FMR/Ergo',
    },
}
