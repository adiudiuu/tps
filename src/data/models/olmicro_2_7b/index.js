// Olmicro 2.7B: Ai2 全开源 hybrid 基座，Gated DeltaNet + 全注意力 4:1，64K context
// 官方卡 2.69B；30 层：24 GDN 线性层不占标准 KV + 6 全注意力；GQA 16Q/8KV
// 仓创建 2026-11-15；BUN-87 时权重尚未公开，本窗口 lastModified 2026-11-30 解禁
// Source: https://huggingface.co/allenai/olmicro-2.7b-base/blob/main/config.json
// Config: num_hidden_layers=30, hidden_size=1536, num_attention_heads=16,
//         num_key_value_heads=8, head_dim=128, max_position_embeddings=65536
//         layer_types: 24×linear_attention + 6×full_attention
export default {
    id: 'olmicro_2_7b',
    name: 'Olmicro 2.7B',
    type: 'dense',
    params: 2.69,
    layers: 30,
    linear_attention_layers: 24, // Gated DeltaNet，不计标准 KV cache
    local_layers: 24,
    sliding_window: 0,
    query_heads: 16,     // num_attention_heads；hidden/head_dim 推不出（1536/128=12）
    kv_heads: 8,
    head_dim: 128,
    hidden_size: 1536,
    max_ctx: 65536,
    tags: ['chat', 'reasoning', 'coding', 'hybrid'],
    released: '2026-11',
    links: {
        hf: 'https://huggingface.co/allenai/olmicro-2.7b-base',
        ms: 'https://modelscope.cn/models/allenai/olmicro-2.7b-base',
    },
}
