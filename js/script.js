'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const github='https://github.com/TienManh-Manilife/';
const projects=[
  {
    "title": "PEP-detection",
    "sub": "Proposed Enhanced Pipeline · Hán–Nôm Text Detection",
    "category": "COMPUTER VISION",
    "filter": "vision",
    "type": "LAB RESEARCH · TEAM PROJECT",
    "color": "#f3b48c",
    "art": "wood",
    "repo": "PEP-detection",
    "featured": true,
    "desc": "Tiền xử lý thích nghi cho ảnh mộc bản Hán–Nôm, hướng đến phát hiện vùng văn bản chính xác hơn mà không thay đổi detector.",
    "tags": [
      "Python",
      "OpenCV",
      "NumPy",
      "Image Processing",
      "PP-OCRv6"
    ],
    "metrics": [
      [
        "84.52%",
        "mIoU · toàn tập"
      ],
      [
        "+4.94 pp",
        "So với ICICPE-2026"
      ],
      [
        "+17.86 pp",
        "mIoU vs raw"
      ],
      [
        "88.23%",
        "F1-score"
      ]
    ],
    "story": [
      [
        "Bài toán & ý tưởng",
        "Ảnh mộc bản bị nghiêng, nền phức tạp, chiếu sáng không đều và nét khắc mờ. Thay vì thay detector, cải thiện đầu vào để tận dụng mô hình có sẵn."
      ],
      [
        "Cải tiến cốt lõi",
        "Global Deskew → Crop đa chiến lược → GP (ước lượng nền Gaussian, chuẩn hóa chiếu sáng) + CDE (CLAHE, Unsharp, White Top-hat). Kernel thích nghi theo kích thước ảnh."
      ],
      [
        "Kết quả & đánh đổi",
        "Trên 2.350 ảnh test, mIoU tăng từ 66,6599% (Raw) và 79,5789% (ICICPE-2026) lên 84,5237%; trên 2.201 ảnh có chữ đạt 88,3828%. Riêng Đại Nam thực lục, ICICPE-2026 vẫn cao hơn về mIoU."
      ]
    ],
    "comparison": {
      "label": "mIoU · 2.350 ảnh test",
      "max": 100,
      "rows": [
        [
          "Raw",
          66.6599,
          "66.66%"
        ],
        [
          "ICICPE-2026",
          79.5789,
          "79.58%"
        ],
        [
          "PEP",
          84.5237,
          "84.52%"
        ]
      ]
    },
    "points": [
      "Đóng góp cá nhân: thiết kế pipeline tiền xử lý ảnh mộc bản; repository là bản fork của dự án nhóm, không tuyên bố sở hữu toàn bộ mã nguồn.",
      "Giữ cố định PP-OCRv6 Medium Detection; PEP là tiền xử lý, không phải detector và không đánh giá độ chính xác nhận dạng ký tự.",
      "401 ảnh validation dùng chọn cấu hình; 2.350 ảnh test độc lập từ Đại Nam thực lục, Tế Xuyên và BTHN. Toàn tập bao gồm 149 ảnh GT rỗng.",
      "So với Raw: +17,8638 điểm phần trăm mIoU; so với ICICPE-2026: +4,9448 điểm phần trăm. F1 toàn tập đạt 88,2341%.",
      "Ablation: bỏ Crop giảm 9,3248 điểm phần trăm mIoU; bỏ GP và CDE giảm 8,6953 điểm phần trăm. Hiệu quả khác nhau giữa các nguồn ảnh.",
      "Nguồn: README và evaluation_summary.csv của PEP-detection; kết quả do nhóm báo cáo."
    ],
    "role": "Image Preprocessing Pipeline Designer",
    "date": "Aug. 2026 – Nov. 2026"
  },
  {
    "title": "SARB & HNFE",
    "sub": "Seasonal Analogue Residual Boosting · Heterogeneous Neural Forecasting Ensemble",
    "category": "MACHINE LEARNING / TIME SERIES / XAI",
    "filter": "ai",
    "type": "ACADEMIC PROJECT · TEAM LEAD",
    "color": "#86c8ff",
    "art": "forecast",
    "repo": "sarb-hnfe",
    "featured": true,
    "desc": "Nghiên cứu dự báo doanh số đa chuỗi, đa bước trên Corporación Favorita: đề xuất SARB (Non-DL) và HNFE (Deep Learning), kết hợp đánh giá theo thời gian và XAI.",
    "tags": [
      "Python",
      "LightGBM",
      "CatBoost",
      "Neural Ensemble",
      "Time Series",
      "TreeSHAP",
      "XAI"
    ],
    "metrics": [
      [
        "−20.59%",
        "SARB · Audit vs baseline"
      ],
      [
        "0.375293",
        "HNFE · RMSLE 4 fold"
      ],
      [
        "0.40233",
        "SARB · Kaggle RMSLE"
      ],
      [
        "0.36240",
        "HNFE · Kaggle RMSLE"
      ]
    ],
    "story": [
      [
        "Bài toán & ý tưởng",
        "Dự báo 16 ngày cho 1.782 chuỗi cửa hàng–nhóm sản phẩm, với nhu cầu gián đoạn, mùa vụ, khuyến mãi và phân phối lệch. So sánh hai hướng tiếp cận: boosting dựa trên mức nền mùa vụ và neural ensemble dị thể."
      ],
      [
        "Cải tiến cốt lõi",
        "SARB: Seasonal Analogue Baseline, LightGBM direct/residual, CatBoost residual, ensemble theo family. HNFE: sáu loại mạng chuyên biệt, multi-seed, tổ hợp 11 member và hậu xử lý."
      ],
      [
        "Kết quả & đánh đổi",
        "SARB đạt Audit RMSLE 0,400890 (giảm 20,59% so với baseline 0,504823), Kaggle 0,40233. HNFE Uniform + PP đạt RMSLE trung bình 0,375293 trên bốn fold; Family LOFO đạt 0,375022. Hai thiết lập đánh giá khác nhau, không dùng các điểm này để kết luận mô hình nào thắng trực tiếp. HNFE đạt Kaggle RMSLE 0,36240 theo CV cập nhật tháng 12/2026; kết quả do nhóm báo cáo, chưa xác minh độc lập trên Kaggle."
      ]
    ],
    "comparison": {
      "label": "SARB · Audit RMSLE ↓",
      "max": 0.6,
      "rows": [
        [
          "Seasonal baseline",
          0.504823,
          "0.504823"
        ],
        [
          "SARB",
          0.40089,
          "0.400890"
        ]
      ]
    },
    "points": [
      "Trưởng nhóm 4 thành viên; phụ trách cả hai mô hình SARB và HNFE.",
      "3.000.888 bản ghi train, 54 cửa hàng, 33 nhóm sản phẩm; 1.782 chuỗi × 16 ngày = 28.512 dự báo. Mục tiêu log1p và RMSLE; phân biệt zero quan sát với thiếu dữ liệu.",
      "SARB: 142 đặc trưng, baseline seasonal analogue, hai nhánh LightGBM và một CatBoost; trọng số thích nghi theo family học trên Development, Audit không dùng để chọn trọng số.",
      "SARB family Development mean 0,377077; LOFO 0,377680; Audit 0,400890 so với baseline 0,504823; Kaggle 0,40233. TreeSHAP và grouped Shapley giải thích hành vi, không chứng minh nhân quả.",
      "HNFE: HurdleNet, Matched HurdleNet, StoreNet, FactorNet, AdaptiveNet và FamilyGraph; tám seed mới mỗi loại, kết hợp member lịch sử, tổng 11 member. AdaptiveNet dùng thêm CalendarNet.",
      "HNFE: Uniform + PP 0,375293; Family fit-all 0,373730; Family LOFO 0,375022. Fit-all không phải đánh giá độc lập; fold 4 không phải Audit. Chênh lệch nhỏ chưa chứng minh ưu thế thống kê.",
      "HNFE XAI: phân rã đóng góp theo member, trọng số hiệu dụng và độ nhạy khi loại member. 240 lượt fit của sáu nhánh, 280 mạng tính cả CalendarNet; khoảng 276,5 phút theo báo cáo.",
      "Nguồn: SARB/SARB.md và HNFE/HNFE.md; kết quả nhóm báo cáo. HNFE đạt Kaggle RMSLE 0,36240 theo CV cập nhật tháng 12/2026; kết quả do nhóm báo cáo, chưa xác minh độc lập trên Kaggle."
    ],
    "role": "Team Leader & ML/DL Model Developer",
    "date": "Oct. 2026 – Dec. 2026"
  },
  {
    "title": "EH-RAG",
    "sub": "Evidence-aware Hybrid Retrieval-Augmented Generation",
    "category": "AI / NLP / LLM",
    "filter": "ai",
    "type": "ACADEMIC TEAM PROJECT",
    "color": "#67e8df",
    "art": "rag",
    "repo": "EH-RAG",
    "featured": true,
    "desc": "Trợ lý chăm sóc khách hàng tiếng Việt có căn cứ, biết chuyển tiếp nhân viên khi thiếu bằng chứng hoặc cần xác minh.",
    "tags": [
      "Python",
      "BM25",
      "BGE-M3",
      "RRF",
      "Qwen3",
      "Ollama"
    ],
    "metrics": [
      [
        "100%",
        "Recall@5 · V200"
      ],
      [
        "+13 pp",
        "Overall Pass vs Lexical"
      ],
      [
        "0.9370",
        "MRR@5 · Retrieval-only"
      ],
      [
        "100%",
        "Handoff recall · 40/40"
      ],
      [
        "−61.54%",
        "False handoffs"
      ]
    ],
    "story": [
      [
        "Bài toán & ý tưởng",
        "RAG không chỉ cần tìm đúng tài liệu mà còn phải biết khi nào không nên trả lời. Kết hợp truy xuất, đánh giá bằng chứng và human-in-the-loop."
      ],
      [
        "Cải tiến cốt lõi",
        "BM25 + BGE-M3, RRF kết hợp Evidence Reranking; Evidence Gate hai ngưỡng, RBAC trước retrieval và kiểm tra đầu ra trước khi trả lời hoặc chuyển tiếp."
      ],
      [
        "Kết quả & đánh đổi",
        "200 câu hỏi: Recall@1 88,75%, Recall@5 100%, Handoff F1 88,89%; Overall Pass 81,50% so với Lexical 68,50%. Độ trễ cao hơn Lexical; lợi ích độc lập của Evidence Gate chưa được chứng minh."
      ]
    ],
    "comparison": {
      "label": "Overall Pass · End-to-End V200",
      "max": 100,
      "rows": [
        [
          "Lexical",
          68.5,
          "68.50%"
        ],
        [
          "Dense-only",
          77.5,
          "77.50%"
        ],
        [
          "Std. Hybrid",
          82,
          "82.00%"
        ],
        [
          "EH-RAG",
          81.5,
          "81.50%"
        ]
      ]
    },
    "points": [
      "Đóng góp cá nhân: thiết kế và triển khai toàn bộ kiến trúc EH-RAG.",
      "Evidence Score E = 0,55C + 0,45S; RRF kết hợp điểm thưởng bằng chứng +0,03E. Hai ngưỡng 0,24 và 0,38 kiểm soát generation và handoff.",
      "Benchmark V200 gồm 160 câu có căn cứ và 40 câu cần chuyển tiếp, 4 cấu hình retrieval-only và 5 cấu hình end-to-end; 1.800 lượt xử lý.",
      "So với Lexical: Recall@1 tăng 7,50 điểm phần trăm, Overall Pass tăng 13 điểm phần trăm, chuyển tiếp nhầm giảm từ 26 xuống 10.",
      "Không bỏ sót 40 trường hợp cần chuyển tiếp trong tập thử. Standard Hybrid và w/o Gate đạt Overall Pass 82%, cao hơn EH-RAG Full 0,5 điểm phần trăm; không khẳng định Full thắng mọi tiêu chí.",
      "Triển khai nội bộ bằng Streamlit, Ollama, SQLite và Docker Compose với quy trình khách hàng/nhân viên/quản trị; dữ liệu doanh nghiệp giả lập.",
      "Nguồn: README, metrics_summary.csv và paired_comparison.csv. Kết quả nhóm báo cáo; dữ liệu dự đoán chi tiết của lượt chạy không còn đầy đủ."
    ],
    "role": "RAG Architecture Designer & Developer",
    "date": "Oct. 2026 – Dec. 2026"
  },
  {
    "title": "NLP-HLK-ViT5",
    "sub": "Long-context Vietnamese Text Summarization",
    "category": "NLP / GENERATIVE AI",
    "filter": "ai",
    "type": "ACADEMIC TEAM PROJECT",
    "color": "#b8a2ff",
    "art": "nlp",
    "repo": "NLP-HLK-ViT5",
    "featured": true,
    "desc": "Pipeline tóm tắt báo chí tiếng Việt dài dựa trên ViT5-base, tập trung khắc phục giới hạn ngữ cảnh và sai lệch thông tin.",
    "tags": [
      "ViT5",
      "PyTorch",
      "MMR",
      "Transformers",
      "NLP"
    ],
    "metrics": [
      [
        "1024",
        "Token đầu vào"
      ],
      [
        "+4.77 pp",
        "ROUGE-1 vs vit5-news"
      ],
      [
        "98.54%",
        "Number consistency"
      ],
      [
        "0.5184",
        "ROUGE-1"
      ]
    ],
    "story": [
      [
        "Bài toán & ý tưởng",
        "Cắt văn bản ở 256–512 token dễ bỏ sót nội dung giữa/cuối bài. Mô hình sinh cũng có thể nhầm tên riêng và số liệu. Chọn lọc ngữ cảnh thay vì chỉ lấy phần đầu."
      ],
      [
        "Cải tiến cốt lõi",
        "Sentence-aware chunking, chấm điểm salience và MMR chọn tối đa 4 chunk; keyword-conditioned generation; sinh 5 ứng viên rồi rerank theo tính nhất quán thực thể và con số."
      ],
      [
        "Kết quả & đánh đổi",
        "Trên 300 mẫu báo chí: ROUGE-1 0,5184, BERTScore F1 0,9008, Number Consistency 98,54%. Hallucination Rate giảm từ 45,53% xuống 39,04% so với vit5-news; inference chậm hơn."
      ]
    ],
    "comparison": {
      "label": "ROUGE-1 · 300 mẫu báo chí",
      "max": 1,
      "rows": [
        [
          "ViT5 SFT",
          0.4321,
          "0.4321"
        ],
        [
          "ViT5-news",
          0.4707,
          "0.4707"
        ],
        [
          "HLK-ViT5",
          0.5184,
          "0.5184"
        ]
      ]
    },
    "points": [
      "Đóng góp cá nhân: thiết kế giải pháp Selective Long-Context, MMR, Reranker và fine-tune ViT5.",
      "Chunk theo câu với overlap 1 câu; chọn tối đa 4 chunk đại diện, bảo toàn thứ tự gốc và giới hạn prompt 1.024 token.",
      "Fine-tune ViT5-base; định hướng bằng từ khóa, tạo 5 ứng viên và xếp hạng lại theo factuality.",
      "ROUGE-2 = 0,2932; ROUGE-L = 0,3434; Entity Precision = 81,81%; Contradiction Rate = 2,11%.",
      "So với Nishikyen/vit5-vietnamese-news: ROUGE-1 +0,0477; Hallucination Rate −6,49 điểm phần trăm; thời gian inference 8,0535 s so với 3,5313 s. Đánh đổi độ trễ lấy chất lượng.",
      "Nguồn: README và benchmark 300 mẫu của nhóm; không suy rộng ra mọi tập dữ liệu."
    ],
    "model": "https://huggingface.co/tmanh217/hlk-vit5",
    "role": "Solution Design & Model Fine-tuning",
    "date": "Aug. 2026"
  },
  {
    "title": "Adaptive Load Balancing",
    "sub": "ALB-MTT · Distributed Systems",
    "category": "SYSTEM DESIGN",
    "filter": "systems",
    "type": "TEAM PROJECT",
    "color": "#85b9ff",
    "art": "network",
    "repo": "adaptive-load-balancing",
    "desc": "Kiến trúc cân bằng tải Layer 7: quan sát đa chỉ số, định tuyến dự đoán và điều tiết đồng thời.",
    "tags": [
      "FastAPI",
      "Docker",
      "Python",
      "Nginx"
    ],
    "metrics": [
      [
        "144",
        "Lượt benchmark"
      ],
      [
        "1 / 8",
        "Hạng tổng hợp"
      ]
    ],
    "points": [
      "Đóng góp theo README: gateway, dashboard, proxy, metrics, benchmark và ALB-MTT cùng nhóm.",
      "Quan sát CPU, RAM, latency, concurrency và error rate; routing dự đoán, FIFO admission, failure recovery.",
      "Xếp hạng 1/8 trong thiết lập 8 phương pháp × 6 kịch bản × 3 lần; không khẳng định tối ưu mọi môi trường. Phương pháp heuristic, không phải deep learning."
    ]
  },
  {
    "title": "MongoDB × MySQL",
    "sub": "Database Design & Performance Comparison",
    "category": "DATABASE ENGINEERING",
    "filter": "systems",
    "type": "TEAM PROJECT",
    "color": "#8ce9ad",
    "art": "db",
    "repo": "mongodb-mysql-comparison",
    "desc": "Thiết kế CSDL nhân khẩu: mô hình quan hệ chuẩn hóa và mô hình document; đối chiếu schema, index và hiệu năng cùng workload.",
    "tags": [
      "MySQL",
      "MongoDB",
      "Schema Design",
      "Indexing"
    ],
    "metrics": [
      [
        "2",
        "Mô hình dữ liệu"
      ],
      [
        "5",
        "Mức concurrency"
      ]
    ],
    "points": [
      "MySQL: 6 bảng quản lý đơn vị hành chính, hộ gia đình, nhân khẩu, thành viên và lịch sử cư trú; PK, FK, unique index.",
      "MongoDB: profile equivalent ánh xạ bảng sang collection; profile optimized gộp thông tin thành viên và lịch sử cư trú vào document nhân khẩu để hỗ trợ truy vấn đọc.",
      "Benchmark sử dụng dữ liệu giả lập, secondary index, concurrency 1/4/8/16/32 và 5 lần lặp; theo dõi CPU, RAM, Disk I/O.",
      "Profile optimized thiên về đọc, không triển khai đầy đủ transaction cập nhật hộ/cư trú. Không kết luận hệ quản trị nào luôn nhanh hơn."
    ]
  },
  {
    "title": "CaroAI",
    "sub": "Gomoku-style Search Engine",
    "category": "CLASSICAL AI / ALGORITHMS",
    "filter": "ai",
    "type": "TEAM PROJECT",
    "color": "#e0d08a",
    "art": "game",
    "repo": "Caro-AI",
    "desc": "So sánh Minimax và Alpha-Beta Pruning; thiết kế heuristic và move ordering cho trò chơi Caro.",
    "tags": [
      "Python",
      "Minimax",
      "Alpha-Beta",
      "Pygame"
    ],
    "points": [
      "Tìm kiếm giới hạn độ sâu, hàm đánh giá heuristic và sắp xếp nước đi.",
      "Tách logic bàn cờ, game state và move generator thành module.",
      "Console/Pygame và benchmark độc lập xuất CSV."
    ]
  },
  {
    "title": "Arkanoid",
    "sub": "Object-oriented Game Development",
    "category": "SOFTWARE ENGINEERING",
    "filter": "software",
    "type": "TEAM PROJECT",
    "color": "#8da9ff",
    "art": "bricks",
    "repo": "Arkanoid",
    "desc": "Game Java thể hiện OOP, design patterns, đa luồng, quản lý trạng thái và lưu tiến trình.",
    "tags": [
      "Java",
      "JavaFX",
      "Swing",
      "OOP"
    ],
    "points": [
      "Áp dụng đóng gói, kế thừa, đa hình và trừu tượng.",
      "Singleton, Factory Method, Observer theo README.",
      "Game loop, power-ups, lưu game và leaderboard."
    ]
  }
];

// Decorative animated SVG concept diagrams; never live inference or benchmark data.
function motionOverlay(kind){
  const packet=(d,dur=2.4,begin=0,r=5,fill='currentColor')=>'<g class="flow-packet"><circle r="'+(r+4)+'" fill="'+fill+'" opacity=".22"/><circle r="'+r+'" fill="'+fill+'"/><circle r="'+(r*.36)+'" fill="#fff"/><animateMotion path="'+d+'" dur="'+dur+'s" begin="'+begin+'s" repeatCount="indefinite"/></g>';
  const pulse=(x,y,r,delay=0)=>'<circle class="motion-ping" cx="'+x+'" cy="'+y+'" r="'+r+'" style="--delay:'+delay+'s"/>';
  const flow=(d,dur=2.6,count=3,r=4)=>Array.from({length:count},(_,i)=>packet(d,dur,-i*dur/count,r)).join('');
  const mark=(x,y,w,h,delay=0)=>'<rect class="motion-detect" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="none" stroke="currentColor" stroke-width="3" style="--delay:'+delay+'s"/>';
  let m='';
  if(kind==='wood'){
    m='<g><rect x="326" y="40" width="126" height="17" rx="3" fill="#49f8ce" opacity=".35"/><path d="M326 56H452" stroke="#a9ffe7" stroke-width="3"/><animateTransform attributeName="transform" type="translate" values="0 0;0 101;0 0" dur="2.8s" repeatCount="indefinite"/></g>';
    for(let i=0;i<4;i++)m+=mark(337,46+i*26,103,24,-i*.38);
    m+=flow('M248 100H312',1.4,2,4);
  }else if(kind==='rag'){
    m=flow('M86 100H128V60H178H248H274V100H296',3.1,3)
      +flow('M86 100H128V140H178H248H274V100H296',3.5,3)
      +flow('M388 100H422V60H451H542',2.2,2)
      +flow('M388 100H422V140H451H542',2.7,2)+pulse(342,100,49,-.4);
  }else if(kind==='nlp'){
    m=flow('M124 100H165H215H249H349H390H465H497H546',3.8,5)
      +pulse(190,100,30,-.8)+pulse(299,100,45,-1.6)+pulse(427,100,34,-2.1)
      +'<g fill="currentColor"><rect x="43" y="42" width="25" height="6" rx="2"/><rect x="43" y="53" width="38" height="6" rx="2"/><animateTransform attributeName="transform" type="translate" values="0 0;26 15;0 0" dur="2s" repeatCount="indefinite"/></g>';
  }else if(kind==='forecast'){
    m=flow('M106 100H130V53H166H286H314V100H343H433',3.4,3)
      +flow('M106 100H130V147H166H286H314V100H343H433',3.8,3)
      +pulse(388,100,42,-1)
      +'<path class="motion-curve" d="M455 132L468 109L480 118L493 82L505 91L518 64L531 77L546 49" fill="none" stroke="#79fce3" stroke-width="3.4" pathLength="100"/>'
      +packet('M455 132L468 109L480 118L493 82L505 91L518 64L531 77L546 49',2.2,0,4,'#79fce3');
  }else if(kind==='network'){
    m=flow('M112 100H190H310H370V48H412H512',3.3,3)
      +flow('M112 100H190H310H370H412H512',2.9,3)
      +flow('M112 100H190H310H370V152H412H512',3.7,3)
      +flow('M462 169V187H250V127',2.7,2,3)+pulse(250,100,58,-.4);
  }else if(kind==='db'){
    m=flow('M180 100H230H325H335',2,3)
      +flow('M335 100H325H230H180',2.5,2,3)+pulse(110,92,58,-.3)+pulse(400,92,58,-1.2)
      +'<g fill="none" stroke="#b9ffd4" stroke-width="3"><ellipse cx="110" cy="62" rx="63" ry="18"/><ellipse cx="400" cy="62" rx="63" ry="18"/><animateTransform attributeName="transform" type="translate" values="0 0;0 80;0 0" dur="2.7s" repeatCount="indefinite"/></g>';
  }else if(kind==='game'){
    m='<path class="motion-curve" d="M244 64L298 118" stroke="#ffe699" stroke-width="4" fill="none" pathLength="100"/>'
      +packet('M244 64L298 118',1.4,0,5,'#ffe699')
      +'<g class="motion-move"><rect x="289" y="109" width="18" height="18" rx="3" fill="#ffe699" fill-opacity=".24" stroke="#ffe699" stroke-width="2"/></g>'+pulse(298,118,17,-.5)
      +'<g fill="#b197ff" font-family="monospace" font-size="19" text-anchor="middle"><text x="316" y="100">O<animate attributeName="opacity" values=".1;1;1;.1" dur="2.8s" repeatCount="indefinite"/></text></g>';
  }else if(kind==='bricks'){
    m='<g><circle r="10" fill="#fff" opacity=".2"/><circle r="5.5" fill="#fff"/><animateMotion path="M280 158L320 115L390 62L430 125L363 158L298 76L248 125L280 158" dur="3.2s" repeatCount="indefinite"/></g>'
      +'<rect x="237" y="165" width="86" height="7" rx="3" fill="#b8e5ff"><animateTransform attributeName="transform" type="translate" values="0 0;70 0;83 0;0 0" dur="3.2s" repeatCount="indefinite"/></rect>'
      +'<rect x="353" y="54" width="40" height="15" rx="3" fill="#b8e5ff"><animate attributeName="opacity" values=".2;1;.2;1;.2" dur="3.2s" repeatCount="indefinite"/></rect>';
  }
  return '<g class="motion-layer" aria-hidden="true">'+m+'</g>';
}
// All graphics are illustrative SVG diagrams, not screenshots or benchmark plots.
function visual(kind){const node=(x,y,w,h,t)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#111d30" stroke="currentColor" stroke-opacity=".75"/><text x="${x+w/2}" y="${y+h/2+4}" text-anchor="middle" font-size="11" fill="#ecf4ff" font-family="monospace">${t}</text>`;const path=(d)=>`<path d="${d}" fill="none" stroke="currentColor" stroke-width="1.5" opacity=".7" class="trace"/>`;let s='';
if(kind==='rag'){s=path('M86 100H128V60H178M128 100V140H178M248 60H274V100H296M248 140H274V100')+node(16,82,70,36,'QUERY')+node(178,42,70,36,'BM25')+node(178,122,70,36,'BGE-M3')+node(296,81,92,38,'GATE')+path('M388 100H422V60H451M422 100V140H451')+node(451,42,91,36,'ANSWER')+node(451,122,91,36,'HUMAN');}
else if(kind==='nlp'){s=node(24,77,100,46,'DOCUMENT')+path('M124 100H165M215 100H249M349 100H390M465 100H497')+node(165,78,50,44,'MMR')+node(249,78,100,44,'ViT5')+node(390,78,75,44,'RERANK')+node(497,78,49,44,'OUT');for(let i=0;i<4;i++)s+=`<rect x="${39+i*15}" y="${40+i*3}" width="10" height="23" rx="2" fill="currentColor" opacity="${.3+i*.13}"/>`;}
else if(kind==='forecast'){s=node(14,78,92,44,'HISTORY')+path('M106 100H130V53H166M130 100V147H166')+node(166,32,120,42,'SARB / BOOST')+node(166,126,120,42,'HNFE / NEURAL')+path('M286 53H314V100H343M286 147H314V100')+node(343,78,90,44,'FORECAST')+path('M433 100H452');s+=`<g fill="none" stroke="currentColor" stroke-width="2"><path d="M454 148H548M454 148V42" opacity=".35"/><path d="M455 132L468 109L480 118L493 82L505 91L518 64L531 77L546 49" class="trace"/><path d="M455 132L468 118L480 122L493 92L505 100L518 76L531 86L546 62" opacity=".45"/></g>`;}
else if(kind==='network'){s=path('M112 100H190M310 100H370V48H412M370 100H412M370 100V152H412')+node(25,82,87,36,'CLIENT')+node(190,73,120,54,'GATEWAY')+node(412,31,100,34,'BACKEND A')+node(412,83,100,34,'BACKEND B')+node(412,135,100,34,'BACKEND C')+path('M462 169V187H250V127');}
else if(kind==='db'){for(let j=0;j<2;j++){const x=110+j*290;s+=`<g transform="translate(${x} 50)" fill="#142334" stroke="currentColor"><path d="M-65 12V96C-65 120 65 120 65 96V12"/><ellipse cx="0" cy="12" rx="65" ry="20"/><path d="M-65 44C-65 68 65 68 65 44M-65 74C-65 98 65 98 65 74" fill="none" opacity=".6"/></g><text x="${x}" y="${j?178:178}" fill="#ecf4ff" text-anchor="middle" font-size="12" font-family="monospace">${j?'MySQL':'MongoDB'}</text>`;}s+=path('M180 100H230M325 100H335')+node(230,82,95,36,'COMPARE');}
else if(kind==='floor'){s=`<g fill="#192c3b" stroke="currentColor" stroke-width="2"><rect x="124" y="32" width="312" height="136" rx="3"/><rect x="131" y="39" width="112" height="53" fill="#67e8df24"/><rect x="250" y="39" width="83" height="53" fill="#b197ff26"/><rect x="340" y="39" width="89" height="122" fill="#fa92d829"/><rect x="131" y="112" width="112" height="49" fill="#b197ff25"/><rect x="250" y="112" width="83" height="49" fill="#67e8df20"/></g><g fill="#f1f6fa" font-size="10" font-family="monospace"><text x="147" y="69">ROOM A</text><text x="261" y="69">ROOM B</text><text x="355" y="105">ROOM C</text><text x="147" y="140">ROOM D</text></g><path d="M134 100H334" stroke="#67e8df" stroke-width="2" stroke-dasharray="7 5"/>`;}
else if(kind==='wood'){s=`<rect x="108" y="40" width="126" height="120" rx="6" fill="#5f493e" stroke="currentColor"/><rect x="326" y="40" width="126" height="120" rx="6" fill="#d9cbb2" stroke="currentColor"/>`;for(let i=0;i<4;i++)for(let j=0;j<3;j++){const glyph=['文','字','木','本','古','學'][((i*3+j)%6)];s+=`<text x="${125+j*36}" y="${65+i*26}" fill="#c2a487" opacity="${.5+(i%3)*.1}" font-size="21">${glyph}</text><text x="${343+j*36}" y="${65+i*26}" fill="#26232a" font-size="21">${glyph}</text>`;}s+=`<g stroke="currentColor" stroke-width="1.2" fill="none" opacity=".8">${Array.from({length:4},(_,i)=>`<rect x="337" y="${46+i*26}" width="103" height="24" rx="2"/>`).join('')}</g>`+path('M248 100H312')+`<text x="280" y="91" font-family="monospace" font-size="10" text-anchor="middle" fill="currentColor">DETECT</text>`;}
else if(kind==='game'){for(let i=0;i<9;i++){s+=`<path d="M${208+i*18} 28V172M208 ${28+i*18}H352" stroke="currentColor" opacity=".42"/>`;}for(const [x,y,g] of [[2,2,'X'],[3,3,'X'],[4,4,'X'],[3,2,'O'],[5,5,'O'],[4,2,'O']])s+=`<text x="${208+x*18}" y="${28+y*18+5}" text-anchor="middle" fill="${g==='X'?'#67e8df':'#b197ff'}" font-size="19" font-family="monospace">${g}</text>`;s+=path('M244 64L298 118');}
else if(kind==='bricks'){for(let i=0;i<7;i++)for(let j=0;j<3;j++){s+=`<rect x="${118+i*47}" y="${32+j*22}" width="40" height="15" rx="3" fill="currentColor" opacity="${.25+j*.22}"/>`;}s+=`<rect class="static-game-paddle" x="237" y="165" width="86" height="7" rx="3" fill="currentColor"/><circle cx="320" cy="115" r="6" fill="#fff" class="orbit-dot static-game-ball"/>`+path('M280 165L320 115L390 62');}
else{s=node(110,36,340,128,'')+`<g font-size="13" font-family="monospace"><text x="132" y="64" fill="#67e8df">#include &lt;SDL.h&gt;</text><text x="132" y="89" fill="#c0c9e1">while (running) {</text><text x="150" y="112" fill="#b197ff">update(); render();</text><text x="132" y="138" fill="#c0c9e1">}</text></g>`;}
return `<svg class="visual-svg" viewBox="0 0 560 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${s}${motionOverlay(kind)}</svg>`;}
const tags=a=>a.map(x=>`<span>${x}</span>`).join('');const metrics=a=>(a||[]).map(([v,l])=>`<div class="metric"><b>${v}</b><small>${l}</small></div>`).join('');
const storyMarkup=items=>'<div class="case-story">'+items.map(([heading,copy])=>'<div class="case-block"><h4>'+heading+'</h4><p>'+copy+'</p></div>').join('')+'</div>';
const comparisonMarkup=c=>'<div class="case-comparison"><h4>'+c.label+'</h4>'+c.rows.map(([name,v,label],i)=>'<div class="compare-row '+(i===c.rows.length-1?'proposed':'')+'"><div class="compare-label"><span>'+name+'</span><b>'+label+'</b></div><div class="compare-track"><span style="--bar-width:'+Math.min(100,v/c.max*100)+'%"></span></div></div>').join('')+'<small>So sánh theo kết quả báo cáo của nhóm.</small></div>';
const renderProject=(p,i)=>`<article class="project reveal ${p.featured?'core-project':'support-project'}" data-category="${p.filter}" style="--project-color:${p.color}"><div class="project-visual" data-art="${p.art}"><span class="visual-index">${String(i+1).padStart(2,'0')} / ${p.category}</span>${visual(p.art)}<span class="visual-caption">ANIMATED CONCEPT / ${p.art.toUpperCase()}</span></div><div class="project-body"><div class="project-meta"><span>${p.type}</span><span>${p.featured?'FEATURED CASE STUDY':'SUPPORTING PROJECT'}</span></div><h3>${p.title}</h3>${p.role?`<p class="project-role"><strong>Role:</strong> ${p.role}<br><small>${p.date}</small></p>`:""}<p style="color:#e0e6f3;font-weight:600;margin-bottom:8px">${p.sub}</p><p>${p.desc}</p>${p.story?storyMarkup(p.story.slice(0,2)):''}${p.comparison?comparisonMarkup(p.comparison):''}<div class="tags">${tags(p.tags)}</div>${p.metrics?`<div class="metric-row">${metrics(p.metrics)}</div>`:''}<div class="project-actions"><button class="details-btn" data-project="${i}">${p.featured?'Khám phá case study':'Chi tiết dự án'} ↗</button>${p.repo?`<a class="repo-link" href="${github+p.repo}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`:'<span class="repo-link">Không công khai mã nguồn</span>'}</div></div></article>`;
$('#projects').innerHTML=projects.map((p,i)=>p.featured?renderProject(p,i):'').join('');
$('#supporting-projects').innerHTML=projects.map((p,i)=>!p.featured?renderProject(p,i):'').join('');
const dialog=$('#detail');let previousFocus;
$$('.details-btn').forEach(b=>b.addEventListener('click',()=>{const p=projects[Number(b.dataset.project)];previousFocus=b;$('#detail-category').textContent=p.category+' / '+p.type;$('#detail-title').textContent=p.title+' — '+p.sub;$('#detail-desc').textContent=p.desc;$('#detail-points').innerHTML=(p.story?storyMarkup(p.story):'')+'<h3>'+ (p.featured?'Phương pháp, thực nghiệm & giới hạn':'Kỹ năng & điểm nổi bật')+'</h3><ul>'+p.points.map(t=>`<li>${t}</li>`).join('')+'</ul>'+(p.comparison?comparisonMarkup(p.comparison):'');$('#detail-metrics').innerHTML=metrics(p.metrics);$('#detail-tags').innerHTML=tags(p.tags);$('#detail-link').innerHTML=p.repo?`<a class="btn primary" href="${github+p.repo}" target="_blank" rel="noopener noreferrer">Xem mã nguồn & README ↗</a>`:'<small>Mô tả công khai, không kèm mã nguồn nội bộ.</small>';if(p.model)$('#detail-link').insertAdjacentHTML('beforeend',' <a class="btn secondary" href="'+p.model+'" target="_blank" rel="noopener noreferrer">Hugging Face ↗</a>');dialog.showModal();$('#close-detail').focus();}));$('#close-detail').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>previousFocus?.focus());
// Projects are now grouped by research priority, not a shared filter.
const motionMedia=matchMedia('(prefers-reduced-motion: reduce)');let reduce=motionMedia.matches;try{const v=localStorage.getItem('ntm-motion');if(v!==null)reduce=v==='off'||motionMedia.matches}catch{};function syncMotion(){document.documentElement.classList.toggle('no-motion',reduce);$('#motion').setAttribute('aria-pressed',String(reduce));$('#motion').setAttribute('aria-label',reduce?'Bật chuyển động':'Tắt chuyển động');$('#motion').textContent=reduce?'○':'◉';}syncMotion();$('#motion').addEventListener('click',()=>{reduce=!reduce;syncMotion();try{localStorage.setItem('ntm-motion',reduce?'off':'on')}catch{};if(reduce){$('#role').textContent=roles[0];draw(0)}else startCanvas()});motionMedia.addEventListener?.('change',e=>{if(e.matches){reduce=true;syncMotion();draw(0)}});
const roles=['AI & Computer Vision','Natural Language Processing','Deep Learning & Applied AI','AI Research & Evaluation'];let ri=0,ch=roles[0].length,back=true,wait=14;setInterval(()=>{if(reduce)return;if(wait>0){wait--;return}const r=roles[ri];ch+=back?-1:1;$('#role').textContent=r.slice(0,ch);if(ch===0&&back){ri=(ri+1)%roles.length;back=false;wait=3}else if(ch===r.length&&!back){back=true;wait=22}},85);
const revealObserver='IntersectionObserver'in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('shown');revealObserver.unobserve(e.target)}}),{threshold:.07}):null;if(revealObserver){document.documentElement.classList.add('js');$$('.reveal').forEach(e=>revealObserver.observe(e))}else $$('.reveal').forEach(e=>e.classList.add('shown'));
const navLinks=$$('.navlinks a');const sections=navLinks.map(a=>$(a.getAttribute('href')));let scrollPending=false;function onScroll(){const y=window.scrollY,max=document.documentElement.scrollHeight-innerHeight;$('.progress').style.transform=`scaleX(${max>0?y/max:0})`;$('.backtop').classList.toggle('visible',y>500);let curr=-1;sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.35)curr=i});navLinks.forEach((a,i)=>a.classList.toggle('current',i===curr));scrollPending=false}addEventListener('scroll',()=>{if(!scrollPending){scrollPending=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();$('.backtop').addEventListener('click',()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'}));$('.menu').addEventListener('click',()=>{const open=$('#navlinks').classList.toggle('open');$('.menu').setAttribute('aria-expanded',String(open));$('.menu').textContent=open?'×':'☰'});navLinks.forEach(a=>a.addEventListener('click',()=>{$('#navlinks').classList.remove('open');$('.menu').setAttribute('aria-expanded','false');$('.menu').textContent='☰'}));$('#year').textContent=new Date().getFullYear();
if(matchMedia('(pointer:fine)').matches){addEventListener('pointermove',e=>{if(reduce)return;document.documentElement.style.setProperty('--mx',e.clientX+'px');document.documentElement.style.setProperty('--my',e.clientY+'px')},{passive:true});$$('.project').forEach(el=>{el.addEventListener('pointermove',e=>{if(reduce)return;const r=el.getBoundingClientRect();el.style.setProperty('--rx',((.5-(e.clientY-r.top)/r.height)*6)+'deg');el.style.setProperty('--ry',(((e.clientX-r.left)/r.width-.5)*6)+'deg')});el.addEventListener('pointerleave',()=>{el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')})});const m=$('.magnetic');m.addEventListener('pointermove',e=>{if(reduce)return;const r=m.getBoundingClientRect();m.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.10}px,${(e.clientY-r.top-r.height/2)*.13}px)`});m.addEventListener('pointerleave',()=>m.style.transform='');}
// 3D point-cloud sphere with perspective projection and pointer parallax.
const canvas=$('#sphere'),ctx=canvas.getContext('2d');let W=0,H=0,frame=0,inView=true,px=0,py=0,tx=0,ty=0;const pts=[],edges=[];const N=matchMedia('(max-width:680px)').matches?160:300;for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*Math.PI*(3-Math.sqrt(5));pts.push([Math.cos(a)*r,y,Math.sin(a)*r]);}for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){const a=pts[i],b=pts[j],d=(a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2;if(d<.093)edges.push([i,j])}function resize(){const r=canvas.getBoundingClientRect();W=r.width;H=r.height;const d=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(W*d);canvas.height=Math.round(H*d);ctx.setTransform(d,0,0,d,0,0);draw(0)}function draw(t){if(!ctx||!W||!H)return;ctx.clearRect(0,0,W,H);px+=(tx-px)*.045;py+=(ty-py)*.045;const morph=reduce?0:Math.min(1,Math.max(0,scrollY/Math.max(1,innerHeight)));const a=t*.00023+px*.35+morph*.8,b=.28+Math.sin(t*.00021)*.15+py*.25+morph*.5,R=Math.min(W,H)*(.33-.055*morph);const ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);const q=pts.map(([x,y,z])=>{const wave=1+.07*Math.sin(y*7+t*.001)*(reduce?0:1)+morph*.12*Math.cos(y*5);x*=wave;z*=wave;const X=x*ca-z*sa,Z=x*sa+z*ca,Y=y*cb-Z*sb,zz=y*sb+Z*cb,scale=3.3/(3.3-zz);return {x:W/2+X*R*scale,y:H/2+Y*R*scale,z:zz,s:scale}});for(const [i,j]of edges){const u=q[i],v=q[j];ctx.strokeStyle=`rgba(155,176,255,${Math.max(.035,(u.z+v.z+2)*.065)})`;ctx.lineWidth=.65;ctx.beginPath();ctx.moveTo(u.x,u.y);ctx.lineTo(v.x,v.y);ctx.stroke()}q.sort((a,b)=>a.z-b.z);for(const p of q){ctx.fillStyle=`rgba(${p.z>0?'114,239,223':'181,155,255'},${.22+(p.z+1)*.34})`;ctx.beginPath();ctx.arc(p.x,p.y,(1.1+Math.max(0,p.z)*1.3)*p.s,0,Math.PI*2);ctx.fill()}}
function loop(t){frame=0;if(reduce||!inView||document.hidden)return;draw(t);frame=requestAnimationFrame(loop)}function startCanvas(){if(!frame&&!reduce&&inView&&!document.hidden)frame=requestAnimationFrame(loop)}if(ctx){resize();if('ResizeObserver'in window)new ResizeObserver(resize).observe(canvas);else addEventListener('resize',resize);$('.orbit-stage').addEventListener('pointermove',e=>{if(reduce)return;const r=canvas.getBoundingClientRect();tx=(e.clientX-r.left)/r.width-.5;ty=(e.clientY-r.top)/r.height-.5});$('.orbit-stage').addEventListener('pointerleave',()=>{tx=ty=0});if('IntersectionObserver'in window)new IntersectionObserver(es=>{inView=es[0].isIntersecting;startCanvas()}).observe(canvas);document.addEventListener('visibilitychange',startCanvas);startCanvas();}
