// NVIDIA Nemotron 3.5 Bolt E2B: Gemma-4-E2B 后训练稠密 SLM
// 官方卡：5B total / 2B effective；BF16 safetensors 5.12B，与已入库 Gemma 4 E2B 同几何，params 取 5.1
// Hugging Face 发布日 2026-12-04（OpenMDW-1.1）；2GB Q4_K_M 量化仓不另入库
// 35 层 4:1：28 sliding_attention（window=512）+ 7 full_attention
// local: kv_heads=1, head_dim=256 / global: global_head_dim=512（num_global_key_value_heads 为空，同 local=1）
// Q 头数 8，hidden/head_dim=1536/256=6，推不出，显式 query_heads
// max_ctx 取 text_config 原生 max_position_embeddings=131072（卡面 Input/Output 写 64K）
// pipeline 为 text-generation；config 虽带 Gemma 4 vision 块，不建模视觉
// Source: https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-E2B-BF16/blob/main/config.json
// text_config: num_hidden_layers=35, hidden_size=1536, num_attention_heads=8,
//         num_key_value_heads=1, head_dim=256, global_head_dim=512, sliding_window=512,
//         max_position_embeddings=131072
export default {
    id: 'nemotron_3_5_bolt_e2b',
    name: 'NVIDIA Nemotron 3.5 Bolt E2B (5.1B)',
    type: 'dense',
    params: 5.1,
    layers: 35,
    query_heads: 8, // num_attention_heads；hidden/head_dim 推不出（1536/256=6）
    kv_heads: 1,
    head_dim: 256,
    global_head_dim: 512,
    local_layers: 28,
    sliding_window: 512,
    hidden_size: 1536,
    max_ctx: 131072,
    tags: ['chat', 'reasoning', 'coding', 'multilingual', 'agentic'],
    released: '2026-12',
    links: {
        hf: 'https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-E2B-BF16',
    },
}
