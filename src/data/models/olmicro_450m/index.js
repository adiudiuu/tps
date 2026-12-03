// Olmicro 450M: Ai2 全开源 hybrid 基座，Gated DeltaNet + 全注意力 4:1，64K context
// 官方卡 454.2M；15 层：12 GDN 线性层不占标准 KV + 3 全注意力；8Q/8KV
// 仓创建 2026-11-15；本窗口 lastModified 2026-11-30 解禁
// Source: https://huggingface.co/allenai/olmicro-450m-base/blob/main/config.json
// Config: num_hidden_layers=15, hidden_size=768, num_attention_heads=8,
//         num_key_value_heads=8, head_dim=128, max_position_embeddings=65536
//         layer_types: 12×linear_attention + 3×full_attention
export default {
    id: 'olmicro_450m',
    name: 'Olmicro 450M',
    type: 'dense',
    params: 0.454,
    layers: 15,
    linear_attention_layers: 12,
    local_layers: 12,
    sliding_window: 0,
    query_heads: 8,      // num_attention_heads；hidden/head_dim 推不出（768/128=6）
    kv_heads: 8,
    head_dim: 128,
    hidden_size: 768,
    max_ctx: 65536,
    tags: ['chat', 'reasoning', 'coding', 'hybrid'],
    released: '2026-11',
    links: {
        hf: 'https://huggingface.co/allenai/olmicro-450m-base',
        ms: 'https://modelscope.cn/models/allenai/olmicro-450m-base',
    },
}
