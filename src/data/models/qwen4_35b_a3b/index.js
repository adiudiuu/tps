// Qwen4-35B-A3B: 35B-A3B MoE + 20B n-gram + 2B MTP，GDN + Qwen Sparse Attention，原生多模态，1M ctx
// 40 层：30 GatedDeltaNet + 10 全注意力（full_attention_interval=4）；256 routed top-8 + 1 shared
// 语言侧 README：35B 总参 / 3B 激活，另加 20B n-gram 与 2B MTP；safetensors 合计 56.82B，与 57B 同口径
// Q 头数 16，hidden/head_dim=2048/256=8，推不出，显式 query_heads
// Open weights: 2026-12-03（HF + ModelScope，Apache 2.0）；FP8 同几何仓不另入库
// Source: https://huggingface.co/Qwen/Qwen4-35B-A3B/blob/main/config.json
// text_config: num_hidden_layers=40, hidden_size=2048, num_attention_heads=16,
//         num_key_value_heads=2, head_dim=256, num_experts=256, num_experts_per_tok=8,
//         shared_expert_intermediate_size=512, max_position_embeddings=1048576
// Vision (qwen4_moe_vision): depth=27, hidden=1152, intermediate=4304, patch=16,
//         spatial_merge=2, num_position_embeddings=2304 → 2304/2²=576 token；编码器约 0.4B（含在 57B 内）
export default {
    id: 'qwen4_35b_a3b',
    name: 'Qwen4-35B-A3B',
    type: 'moe',
    params: 57, // 35B MoE + 20B n-gram + 2B MTP（README / 权重 VRAM 口径，含 ViT）
    active_params: 3,
    experts: 256,
    experts_per_token: 8,
    moe_execution: 'shared_routed',
    layers: 40,
    linear_attention_layers: 30, // GatedDeltaNet
    local_layers: 30,
    sliding_window: 0,
    query_heads: 16, // num_attention_heads；hidden/head_dim 推不出（2048/256=8）
    kv_heads: 2,
    head_dim: 256,
    hidden_size: 2048,
    max_ctx: 1048576,
    vision_encoder_params: 0.4,
    vision_encoder_in_params: true, // 57B 权重口径已含 ViT
    vision_seq_tokens: 576,
    tags: ['chat', 'multilingual', 'coding', 'reasoning', 'vision', 'multimodal', 'agentic'],
    released: '2026-12',
    links: {
        hf: 'https://huggingface.co/Qwen/Qwen4-35B-A3B',
        ms: 'https://modelscope.cn/models/Qwen/Qwen4-35B-A3B',
    },
}
