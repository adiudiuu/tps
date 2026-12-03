// Olmicro 1.4B: Ai2 全开源 hybrid 基座，Gated DeltaNet + 全注意力 4:1，64K context
// 官方卡 1.42B；20 层：16 GDN 线性层不占标准 KV + 4 全注意力；GQA 16Q/8KV
// 仓创建 2026-11-15；本窗口 lastModified 2026-11-30 解禁
// Source: https://huggingface.co/allenai/olmicro-1.4b-base/blob/main/config.json
// Config: num_hidden_layers=20, hidden_size=1280, num_attention_heads=16,
//         num_key_value_heads=8, head_dim=128, max_position_embeddings=65536
//         layer_types: 16×linear_attention + 4×full_attention
export default {
    id: 'olmicro_1_4b',
    name: 'Olmicro 1.4B',
    type: 'dense',
    params: 1.42,
    layers: 20,
    linear_attention_layers: 16,
    local_layers: 16,
    sliding_window: 0,
    query_heads: 16,     // num_attention_heads；hidden/head_dim 推不出（1280/128=10）
    kv_heads: 8,
    head_dim: 128,
    hidden_size: 1280,
    max_ctx: 65536,
    tags: ['chat', 'reasoning', 'coding', 'hybrid'],
    released: '2026-11',
    links: {
        hf: 'https://huggingface.co/allenai/olmicro-1.4b-base',
        ms: 'https://modelscope.cn/models/allenai/olmicro-1.4b-base',
    },
}
