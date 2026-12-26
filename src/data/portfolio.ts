export type Lang = "en" | "vi";

export interface LocalizedText {
  en: string;
  vi: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: LocalizedText;
  year: string;
  category: "cloud" | "ai" | "network";
  categoryLabel: LocalizedText;
  status: LocalizedText;
  repoUrl?: string;
  summary: LocalizedText;
  highlightMetric: LocalizedText;
  architectureFlow: string[];
  details: {
    context: LocalizedText;
    implementation: { en: string[]; vi: string[] };
    outcomes: { label: LocalizedText; value: string }[];
  };
  stack: string[];
}

export interface ExperienceItem {
  id: string;
  period: LocalizedText;
  role: string;
  company: string;
  location: LocalizedText;
  summary: LocalizedText;
  highlights: { en: string[]; vi: string[] };
  stack: string[];
}

export interface CertificationItem {
  name: string;
  code: string;
  issuer: string;
  status: "earned" | "preparing";
  badgeText: LocalizedText;
  detail: LocalizedText;
}

export interface SkillDomain {
  index: string;
  domain: LocalizedText;
  items: string[];
}

export const PROFILE = {
  name: "Huỳnh Minh Hiếu",
  handle: "mhieudzvcl",
  birthDate: "31/10/2005",
  location: {
    en: "Thu Duc, Ho Chi Minh City, Vietnam",
    vi: "Thủ Đức, TP. Hồ Chí Minh, Việt Nam",
  },
  role: {
    en: "Cloud, DevOps & Network Engineer",
    vi: "Kỹ sư Cloud, DevOps & Hệ thống Mạng",
  },
  availability: {
    en: "Open to Cloud · DevOps · Network roles",
    vi: "Sẵn sàng cho vị trí Cloud · DevOps · Network",
  },
  tagline: {
    en: "Final-year Computer Networks student at VNU-UIT (Mar 2027) and former CMC Cloud Fresher at CMC Telecom.",
    vi: "Sinh viên năm cuối ngành Mạng Máy Tính tại VNU-UIT (03/2027), cựu CMC Cloud Fresher tại CMC Telecom.",
  },
  headline: {
    enPrefix: "Building resilient ",
    enEmphasis: "cloud infrastructure",
    enSuffix: ", automated security controls, and applied AI systems.",
    viPrefix: "Thiết kế ",
    viEmphasis: "hạ tầng cloud tin cậy",
    viSuffix: ", tự động hóa bảo mật mạng và các hệ thống AI ứng dụng.",
  },
  bio: {
    en: [
      "I am a final-year Computer Networks and Data Communications student at the University of Information Technology (UIT) – VNU-HCM, focused on bridging production cloud infrastructure, enterprise network security, and applied AI.",
      "Most recently, as a CMC Cloud Fresher at CMC Telecom (Jul – Nov 2026), I designed, deployed, and operated multi-node Kubernetes clusters, Palo Alto VM-Series Active/Passive HA firewalls, HashiCorp Vault HA, Argo CD GitOps pipelines, and full Prometheus/Grafana/Loki observability stacks.",
      "Currently, I am completing my graduation thesis on Cross-Domain Building Damage Assessment from satellite imagery while building AIOps tooling for automated alert triage and firewall compliance auditing.",
    ],
    vi: [
      "Mình là sinh viên năm cuối ngành Mạng Máy Tính và Truyền Thông Dữ Liệu tại Trường Đại học Công nghệ Thông tin (UIT) – ĐHQG TP.HCM, tập trung vào hạ tầng cloud, bảo mật mạng doanh nghiệp, DevSecOps và AI ứng dụng.",
      "Gần đây nhất, trong vai trò CMC Cloud Fresher tại CMC Telecom (07 – 11/2026), mình trực tiếp thiết kế, triển khai và vận hành cụm Kubernetes đa node, tường lửa Palo Alto VM-Series HA Active/Passive, HashiCorp Vault HA, luồng GitOps với Argo CD và hệ thống giám sát Prometheus/Grafana/Loki.",
      "Hiện tại, mình đang hoàn thiện khóa luận tốt nghiệp về Deep Learning & Computer Vision (đánh giá thiệt hại công trình từ ảnh vệ tinh đa miền) đồng thời nghiên cứu AIOps cho phân loại cảnh báo mạng và tự động hóa kiểm toán bảo mật.",
    ],
  },
  links: {
    github: "https://github.com/mhieudzvcl",
    linkedin:
      "https://www.linkedin.com/in/hu%E1%BB%B3nh-minh-hi%E1%BA%BFu-9754413a9/",
    facebook: "https://web.facebook.com/mhieu310?locale=vi_VN",
    email: "minhhieu31005@gmail.com",
    phone: "0854474979",
    phoneDisplay: "+84 854 474 979",
  },
  education: {
    school: {
      en: "University of Information Technology (UIT) — VNU-HCM",
      vi: "Đại học Công Nghệ Thông Tin (UIT) — ĐHQG TP.HCM",
    },
    degree: {
      en: "B.Eng. in Computer Networks and Data Communications",
      vi: "Cử nhân Mạng Máy Tính và Truyền Thông Dữ Liệu",
    },
    period: {
      en: "2023 — Expected Mar 2027",
      vi: "2023 — Dự kiến tốt nghiệp 03/2027",
    },
    note: {
      en: "Graduation Thesis: Cross-Domain Building Damage Assessment using Siamese U-Net & Scale-MAE on Bi-Temporal Satellite Imagery",
      vi: "Khóa luận tốt nghiệp: Đánh giá thiệt hại công trình đa miền sử dụng Siamese U-Net & Scale-MAE trên ảnh vệ tinh song thời điểm",
    },
  },
};

export const KEY_METRICS = [
  {
    index: "01",
    label: { en: "Experience", vi: "Kinh nghiệm" },
    value: "CMC Telecom",
    sub: { en: "CMC Cloud Fresher · 2026", vi: "CMC Cloud Fresher · 2026" },
  },
  {
    index: "02",
    label: { en: "Cloud Certs", vi: "Chứng chỉ AWS" },
    value: "AWS CLF · AIF",
    sub: { en: "SAA & SOA · Jan 2027", vi: "SAA & SOA · 01/2027" },
  },
  {
    index: "03",
    label: { en: "English", vi: "Tiếng Anh" },
    value: "TOEIC 890",
    sub: { en: "LR 890/990 · SW 340/400", vi: "LR 890/990 · SW 340/400" },
  },
  {
    index: "04",
    label: { en: "Education", vi: "Học vấn" },
    value: "VNU-UIT",
    sub: { en: "Computer Networks · 2023–27", vi: "Mạng Máy Tính · 2023–27" },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "cmc-telecom",
    period: {
      en: "Jul 2026 — Nov 2026",
      vi: "07/2026 — 11/2026",
    },
    role: "CMC Cloud Fresher",
    company: "CMC Telecom",
    location: {
      en: "Ho Chi Minh City, Vietnam",
      vi: "TP. Hồ Chí Minh, Việt Nam",
    },
    summary: {
      en: "Engineered and operated production-grade Kubernetes, network security, GitOps, and observability infrastructure on CMC Cloud.",
      vi: "Thiết kế, triển khai và vận hành hạ tầng cloud chuẩn production trên CMC Cloud gồm Kubernetes, bảo mật mạng đa tầng, GitOps và observability.",
    },
    highlights: {
      en: [
        "Designed, deployed, and operated multi-node Kubernetes clusters on CMC Cloud with strict Dev/Prod environment isolation, Envoy Gateway ingress routing, and HPA / KEDA event-driven autoscaling.",
        "Architected VPC networking and multi-layer security controls: subnet segmentation, Palo Alto VM-Series Active/Passive HA firewalls (HA1/HA2 sync, routing, NAT, security policies), Kubernetes NetworkPolicies, and HashiCorp Vault HA integrated with External Secrets Operator (ESO).",
        "Implemented GitOps delivery and automated CI/CD pipelines using Argo CD and GitHub Actions for container image builds and PR-gated promotion across Dev and Prod.",
        "Built and maintained a unified observability stack using Prometheus, Grafana, Loki, Grafana Alloy, and Alertmanager covering cluster, infrastructure, and application health.",
      ],
      vi: [
        "Thiết kế, triển khai và vận hành cụm Kubernetes đa node trên CMC Cloud với phân tách môi trường Dev/Prod, định tuyến qua Envoy Gateway và tự động mở rộng HPA / KEDA.",
        "Cấu hình mạng VPC và bảo mật đa lớp: phân tách subnet, cặp tường lửa Palo Alto VM-Series Active/Passive HA (đồng bộ HA1/HA2, routing, NAT, security policy), Kubernetes NetworkPolicies và HashiCorp Vault HA kết hợp External Secrets Operator (ESO).",
        "Xây dựng quy trình GitOps và CI/CD tự động bằng Argo CD và GitHub Actions cho build container và kiểm duyệt PR khi đưa thay đổi từ Dev lên Prod.",
        "Triển khai và duy trì hệ thống observability toàn diện gồm Prometheus, Grafana, Loki, Grafana Alloy và Alertmanager cho giám sát hạ tầng, cluster và ứng dụng.",
      ],
    },
    stack: [
      "CMC Cloud",
      "Kubernetes",
      "Palo Alto VM-Series HA",
      "Envoy Gateway",
      "KEDA",
      "HashiCorp Vault HA",
      "Argo CD",
      "GitHub Actions",
      "Prometheus",
      "Grafana",
      "Loki & Alloy",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "bank-of-hian",
    index: "01",
    title: "Bank of HiAn — CMC Cloud Infrastructure & GitOps",
    subtitle: {
      en: "Production-style Banking Microservices Platform on CMC Cloud",
      vi: "Hạ tầng Kubernetes & GitOps chuẩn Production cho Microservices Ngân hàng",
    },
    year: "2026",
    category: "cloud",
    categoryLabel: { en: "Cloud & DevSecOps", vi: "Cloud & DevSecOps" },
    status: { en: "CMC Telecom · Private", vi: "CMC Telecom · Nội bộ" },
    summary: {
      en: "Multi-node Kubernetes banking workload on CMC Cloud hardened with Palo Alto VM-Series Active/Passive HA firewalls, Vault HA/ESO secret sync, Envoy Gateway, KEDA autoscaling, and Argo CD GitOps.",
      vi: "Triển khai hệ thống microservices ngân hàng trên cụm Kubernetes đa node tại CMC Cloud với tường lửa Palo Alto HA Active/Passive, Vault HA/ESO, Envoy Gateway, KEDA và Argo CD GitOps.",
    },
    highlightMetric: {
      en: "Multi-Node K8s · Palo Alto HA · GitOps",
      vi: "Kubernetes Đa Node · Palo Alto HA · GitOps",
    },
    architectureFlow: [
      "Internet Traffic → Palo Alto VM-Series Active/Passive HA (HA1/HA2 Sync, NAT, Security Policies)",
      "Segmented VPC Subnets → Envoy Gateway Ingress → Multi-Node Kubernetes (Dev / Prod Isolation)",
      "GitHub Actions CI → PR-Gated Argo CD GitOps Sync → HPA & KEDA Autoscaled Workloads",
      "HashiCorp Vault HA + External Secrets Operator (ESO) + Kubernetes NetworkPolicies",
      "Prometheus · Grafana · Loki · Grafana Alloy · Alertmanager Observability Plane",
    ],
    details: {
      context: {
        en: "Built during the CMC Cloud Fresher program at CMC Telecom to mirror enterprise banking cloud architecture with high availability, zero-trust network segmentation, secrets hygiene, and declarative GitOps operations.",
        vi: "Xây dựng trong chương trình CMC Cloud Fresher tại CMC Telecom nhằm mô phỏng kiến trúc cloud ngân hàng đạt độ sẵn sàng cao, phân vùng mạng chặt chẽ, quản lý secrets tập trung và vận hành GitOps.",
      },
      implementation: {
        en: [
          "Provisioned segmented VPC topologies with Active/Passive Palo Alto VM-Series HA pairs handling perimeter security, routing, NAT, and session synchronization.",
          "Deployed isolated Dev and Prod Kubernetes environments fronted by Envoy Gateway and scaled dynamically with HPA and KEDA.",
          "Secured runtime credentials via HashiCorp Vault HA synchronized into cluster workloads through External Secrets Operator (ESO) alongside strict NetworkPolicies.",
          "Automated container builds and declarative rollouts with GitHub Actions and Argo CD; instrumented full metrics, logs, and alerting with Prometheus, Loki, Grafana Alloy, and Alertmanager.",
        ],
        vi: [
          "Thiết lập mạng VPC phân tầng cùng cặp tường lửa Palo Alto VM-Series Active/Passive HA xử lý định tuyến, NAT, chính sách bảo mật và đồng bộ phiên.",
          "Triển khai môi trường Kubernetes tách biệt Dev/Prod đi qua Envoy Gateway và tự động co giãn tài nguyên bằng HPA & KEDA.",
          "Bảo vệ thông tin nhạy cảm bằng HashiCorp Vault HA đồng bộ qua External Secrets Operator (ESO) kết hợp Kubernetes NetworkPolicies.",
          "Tự động hóa build và triển khai bằng GitHub Actions + Argo CD; giám sát đầy đủ metric, log và cảnh báo với Prometheus, Loki, Grafana Alloy và Alertmanager.",
        ],
      },
      outcomes: [
        { label: { en: "Perimeter HA", vi: "Tường lửa HA" }, value: "Active / Passive" },
        { label: { en: "Delivery Model", vi: "Mô hình triển khai" }, value: "PR-Gated GitOps" },
        { label: { en: "Secrets Management", vi: "Quản lý Secrets" }, value: "Vault HA + ESO" },
        { label: { en: "Observability", vi: "Giám sát" }, value: "Metrics · Logs · Alerts" },
      ],
    },
    stack: [
      "CMC Cloud",
      "Kubernetes",
      "Palo Alto HA",
      "Argo CD",
      "HashiCorp Vault",
      "Envoy Gateway",
      "KEDA",
      "Prometheus",
      "Loki",
    ],
  },
  {
    id: "network-alert-triage",
    index: "02",
    title: "Network Alert Triage (AIOps)",
    subtitle: {
      en: "Hybrid Semantic-Temporal Alert Clustering & LLM Root-Cause Analysis",
      vi: "Hệ thống AIOps Gom nhóm Cảnh báo Mạng, Xếp hạng P1–P4 & Suy luận LLM",
    },
    year: "2026",
    category: "ai",
    categoryLabel: { en: "AI & AIOps", vi: "AI & AIOps" },
    status: { en: "Open Source · NT539.R11", vi: "Mã nguồn mở · NT539.R11" },
    repoUrl: "https://github.com/mhieudzvcl/Network_Alert_Triage",
    summary: {
      en: "End-to-end AIOps pipeline on a real 13-container Docker infrastructure combining MiniLM embeddings, Adaptive Temporal HDBSCAN, and QLoRA fine-tuned LLM root-cause triage to cut NOC alert storms.",
      vi: "Hệ thống AIOps chạy trên cụm Docker Lab thật 13 container kết hợp MiniLM Embedding, Adaptive Temporal HDBSCAN và LLM tinh chỉnh QLoRA 4-bit để xử lý bão cảnh báo NOC/SRE.",
    },
    highlightMetric: {
      en: "86.3% Alert Reduction · 100% Precision · 9.5× ARI",
      vi: "Giảm 86.3% cảnh báo · Precision 100% · ARI gấp 9.5×",
    },
    architectureFlow: [
      "13-Container Real Docker Lab (Nginx, API, Postgres, Redis, CoreDNS, Net-Gateway + Exporters)",
      "Prometheus (11 PromQL Rules, 5s) → Alertmanager Webhook → Flask Alert Collector",
      "Layer 1: IP Anonymization + all-MiniLM-L6-v2 (384-d) + Adaptive Temporal Decay (τ)",
      "Layer 2: Hybrid Semantic-Temporal HDBSCAN (α=0.40) vs Rule-Based & TF-IDF Baselines",
      "Layer 3: Chain-of-Thought LLM RCA (Groq/Gemini/Ollama + Qwen2.5-3B QLoRA) → Streamlit NOC UI",
    ],
    details: {
      context: {
        en: "Built for NT539.R11 (Applied AI in Networks) using 392 genuine alerts collected across 6 independent fault-injection rounds (Docker outages, network partitions, Linux tc netem latency, stress-ng) — zero synthetic LLM alert data.",
        vi: "Xây dựng cho học phần NT539.R11 với 392 cảnh báo thật thu thập trực tiếp từ Prometheus & Alertmanager qua 6 vòng gieo sự cố hạ tầng thật (Docker stop, ngắt mạng, tc netem, stress-ng).",
      },
      implementation: {
        en: [
          "Engineered a 13-container Docker testbed with real fault injection scripts across 7 failure modes (DB, DNS, cache, partition, web outage, latency, CPU stress).",
          "Combined L2-normalized MiniLM embeddings with adaptive exponential temporal decay into Temporal HDBSCAN, achieving 98.7% clustering purity and 9.5× higher ARI than rule-based grouping.",
          "Added multi-backend LLM triage (Groq, Gemini, OpenAI, Ollama) with anti-hallucination JSON guardrails and a 5-tab Streamlit NOC Command Center.",
          "Fine-tuned Qwen2.5-3B-Instruct via 4-bit QLoRA (0.96% trainable params) on Colab T4, raising valid JSON output from 82.5% to 100% and root-cause host accuracy from 45% to 100%.",
        ],
        vi: [
          "Dựng cụm lab 13 container Docker thật kèm script gieo 7 kịch bản lỗi hạ tầng và đánh giá đối chứng song song với Rule-Based và TF-IDF.",
          "Kết hợp MiniLM embedding (384 chiều) với khoảng cách thời gian thích nghi trong Temporal HDBSCAN, đạt Clustering Purity 98.7% và ARI cao gấp 9.5 lần Rule-Based.",
          "Xây dựng tầng suy luận nguyên nhân gốc đa backend (Groq/Gemini/OpenAI/Ollama) có guardrail chống ảo giác và giao diện Streamlit NOC 5 tab.",
          "Fine-tune Qwen2.5-3B-Instruct bằng QLoRA 4-bit (0.96% tham số), nâng tỷ lệ JSON hợp lệ từ 82.5% lên 100% và độ chính xác thiết bị gốc từ 45% lên 100%.",
        ],
      },
      outcomes: [
        { label: { en: "Alert Reduction", vi: "Tỷ lệ nén cảnh báo" }, value: "86.26%" },
        { label: { en: "Incident Precision", vi: "Độ chính xác sự cố" }, value: "100.0%" },
        { label: { en: "Clustering Purity", vi: "Độ thuần cụm" }, value: "98.7%" },
        { label: { en: "QLoRA RCA Host Acc", vi: "QLoRA định vị gốc" }, value: "100.0%" },
      ],
    },
    stack: [
      "Python",
      "HDBSCAN",
      "Sentence-Transformers",
      "QLoRA / Qwen2.5",
      "Prometheus",
      "Docker",
      "Streamlit",
    ],
  },
  {
    id: "crossbda",
    index: "03",
    title: "CrossBDA — Cross-Domain Building Damage Assessment",
    subtitle: {
      en: "Graduation Thesis · Deep Learning & Domain Adaptation on Satellite Imagery",
      vi: "Khóa luận tốt nghiệp · Deep Learning & Domain Adaptation trên ảnh vệ tinh",
    },
    year: "2026",
    category: "ai",
    categoryLabel: { en: "AI & Computer Vision", vi: "AI & Thị giác Máy tính" },
    status: { en: "Graduation Thesis", vi: "Khóa luận tốt nghiệp" },
    repoUrl: "https://github.com/mhieudzvcl/CrossBDA",
    summary: {
      en: "Research framework benchmarking and closing cross-domain generalization gaps in bi-temporal satellite building damage assessment (xBD, ida-BD, Myanmar 2025 Earthquake) using Siamese U-Net, Scale-MAE ViT, and FDA.",
      vi: "Framework nghiên cứu đánh giá và cải thiện khả năng tổng quát hóa đa miền cho bài toán phát hiện thiệt hại công trình từ ảnh vệ tinh song thời điểm (xBD, ida-BD, động đất Myanmar 2025).",
    },
    highlightMetric: {
      en: "0.866 F1 Loc (Scale-MAE) · +45.9% OOD Damage F1",
      vi: "0.866 F1 Loc (Scale-MAE) · +45.9% Damage F1 OOD",
    },
    architectureFlow: [
      "Bi-Temporal Pre/Post Satellite Pairs (xBD Source · ida-BD Target · Maxar Myanmar EQ)",
      "Backbones: Siamese U-Net (ResNet-34) & Scale-MAE (ViT-Large Foundation Model)",
      "Domain Adaptation Suite: Fourier Domain Adaptation (FDA), TENT, AdaBN, Linear Probing, TTA",
      "Dual-Head Output: Building Localization + 4-Class Damage Severity (xView2 Metric)",
      "FastAPI + Web UI Visual Classification Demo",
    ],
    details: {
      context: {
        en: "Disaster response models trained on xBD degrade sharply when transferred to unseen geographical regions or sensors. This thesis systematically quantifies the domain shift gap and validates frequency-domain and foundation-model adaptation.",
        vi: "Các mô hình đánh giá thiệt hại thiên tai huấn luyện trên xBD thường suy giảm mạnh khi áp dụng sang khu vực địa lý hoặc cảm biến mới. Khóa luận đo lường khoảng cách domain shift và kiểm chứng các phương pháp thích nghi miền.",
      },
      implementation: {
        en: [
          "Trained Siamese U-Net (ResNet-34) and Scale-MAE (ViT-Large) models on xBD, achieving 0.8660 Localization F1 and 0.7716 xView2 composite score in-distribution.",
          "Evaluated 15+ cross-domain adaptation protocols on Hurricane Ida (ida-BD): FDA Augmentation, Patch/Global FDA Inference, TENT, AdaBN, Pseudo-Labeling, and Few-Shot Linear Probing.",
          "Demonstrated that training-time FDA Augmentation yields a +45.95% relative Damage F1 gain on OOD target imagery (0.1717 → 0.2506) and lifts xView2 score from 0.3258 to 0.3982.",
          "Built an automated Maxar Open Data S3 ingestion pipeline for the 2025 Myanmar Earthquake (Sagaing/Mandalay) case study and a FastAPI web demo.",
        ],
        vi: [
          "Huấn luyện Siamese U-Net (ResNet-34) và Scale-MAE (ViT-Large) trên xBD, đạt 0.8660 F1 định vị công trình và 0.7716 điểm xView2.",
          "Thực nghiệm đối chứng hơn 15 cấu hình thích nghi miền trên tập Hurricane Ida (ida-BD): FDA Augmentation, FDA Inference, TENT, AdaBN, Pseudo-Labeling và Few-Shot.",
          "Chứng minh FDA Augmentation lúc huấn luyện cải thiện +45.95% F1 phân loại mức thiệt hại trên miền đích OOD (0.1717 → 0.2506), nâng xView2 từ 0.3258 lên 0.3982.",
          "Xây dựng pipeline thu thập ảnh vệ tinh Maxar Open Data cho ca thực tế động đất Myanmar 2025 kèm giao diện web FastAPI minh họa.",
        ],
      },
      outcomes: [
        { label: { en: "xBD Localization F1", vi: "F1 Định vị (xBD)" }, value: "0.8660" },
        { label: { en: "xBD xView2 Score", vi: "Điểm xView2 (xBD)" }, value: "0.7716" },
        { label: { en: "OOD Damage F1 Gain", vi: "Cải thiện OOD Dmg" }, value: "+45.95%" },
        { label: { en: "OOD xView2 (FDA)", vi: "xView2 OOD (FDA)" }, value: "0.3982" },
      ],
    },
    stack: [
      "PyTorch",
      "Computer Vision",
      "Scale-MAE (ViT)",
      "Siamese U-Net",
      "Domain Adaptation",
      "OpenCV",
      "FastAPI",
    ],
  },
  {
    id: "cis-palo-alto",
    index: "04",
    title: "CIS Palo Alto Security Auditor",
    subtitle: {
      en: "Automated PAN-OS 11 Compliance Auditing & Controlled Remediation",
      vi: "Tự động Kiểm toán & Khắc phục Cấu hình Palo Alto theo CIS Benchmark",
    },
    year: "2026",
    category: "network",
    categoryLabel: { en: "Networking & Security", vi: "Mạng & Bảo mật" },
    status: { en: "Open Source · Security Automation", vi: "Mã nguồn mở · Security Automation" },
    repoUrl: "https://github.com/mhieudzvcl/CIS-Benchmark-PaloAlto",
    summary: {
      en: "Python automation engine querying Palo Alto VM-Series firewalls via PAN-OS 11 XML API to audit 41 CIS Benchmark v1.2.0 controls, emit evidence-backed HTML/JSON reports, and execute allowlisted dry-run remediation.",
      vi: "Công cụ Python kết nối tường lửa Palo Alto VM-Series qua PAN-OS 11 XML API để kiểm toán tự động 41 tiêu chí CIS Benchmark v1.2.0, xuất báo cáo bằng chứng HTML/JSON và khắc phục có kiểm soát.",
    },
    highlightMetric: {
      en: "41 CIS Controls · PAN-OS 11 XML API · Dry-Run Guard",
      vi: "41 CIS Controls · PAN-OS 11 XML API · Dry-Run",
    },
    architectureFlow: [
      "Rich CLI / Linux Bastion (Tailscale Private Admin Plane) → PAN-OS 11 XML API (HTTPS)",
      "Multi-Firewall Collector (PA-CIS-01 & PA-CIS-02 Running Config + HA Operational State)",
      "YAML CIS Rules Engine + Site Policy → Evidence Verdict (PASS / FAIL / REVIEW / ERROR)",
      "Controlled Remediation Planner (7-Control Allowlist · Dry-Run · Candidate Guard · Commit)",
      "Post-Remediation Re-Audit + Timestamped Before/After HTML & JSON Reports",
    ],
    details: {
      context: {
        en: "Manual firewall hardening audits across enterprise Palo Alto pairs are slow and error-prone. This tool enforces strict read-only audit separation from explicit, operator-approved remediation.",
        vi: "Kiểm tra thủ công cấu hình bảo mật trên các cặp tường lửa doanh nghiệp tốn thời gian và dễ sai sót. Dự án tách bạch hoàn toàn luồng kiểm toán chỉ đọc với luồng khắc phục có phê duyệt.",
      },
      implementation: {
        en: [
          "Implemented 41 CIS Benchmark v1.2.0 controls across Device Logging, Management Interfaces, Password Complexity, Authentication Timeout, HA Sync, WildFire, Anti-Spyware, Zone Protection, and Security Policies.",
          "Designed evidence-first classification distinguishing PASS, FAIL, REVIEW (missing XML evidence), and ERROR so unverified settings are never falsely marked compliant.",
          "Built controlled remediation restricted to a 7-control allowlist with dry-run previews, candidate configuration checks, explicit commit approval, and automatic post-commit re-audit.",
          "Verified across dual Palo Alto VM-Series (PAN-OS 11.2.5) instances on CMC Cloud alongside 12/12 offline pytest XML fixture tests.",
        ],
        vi: [
          "Triển khai 41 tiêu chí CIS Benchmark v1.2.0 bao phủ Logging, Management Interface, Password Policy, Idle Timeout, HA Sync, WildFire, Anti-Spyware, Zone Protection và Security Policy.",
          "Thiết kế đánh giá dựa trên bằng chứng phân biệt rõ PASS, FAIL, REVIEW và ERROR, tuyệt đối không tự chấm đạt khi thiếu dữ liệu XML.",
          "Xây dựng cơ chế khắc phục có kiểm soát giới hạn theo allowlist 7 control với bước dry-run, kiểm tra candidate config, xác nhận commit và tự động quét lại.",
          "Kiểm thử thực tế trên 2 firewall Palo Alto VM-Series (PAN-OS 11.2.5) tại CMC Cloud cùng bộ 12/12 unit test XML offline.",
        ],
      },
      outcomes: [
        { label: { en: "CIS Controls Audited", vi: "Tiêu chí CIS" }, value: "41 Controls" },
        { label: { en: "Remediation Allowlist", vi: "Khắc phục tự động" }, value: "7 Guarded" },
        { label: { en: "Lab Firewalls Tested", vi: "Thiết bị kiểm thử" }, value: "2× PAN-OS 11" },
        { label: { en: "Offline Unit Tests", vi: "Unit Test XML" }, value: "12 / 12 Pass" },
      ],
    },
    stack: [
      "Python",
      "PAN-OS XML API",
      "CIS Benchmark",
      "YAML Rules",
      "Ansible",
      "Palo Alto VM-Series",
      "Pytest",
    ],
  },
  {
    id: "devsecops-eks",
    index: "05",
    title: "DevSecOps & GitOps Platform (AWS EKS)",
    subtitle: {
      en: "End-to-End Microservices Delivery with IaC Security Scanning & Observability",
      vi: "Nền tảng Microservices AWS EKS tích hợp DevSecOps, GitOps & Giám sát",
    },
    year: "2026",
    category: "cloud",
    categoryLabel: { en: "Cloud & DevSecOps", vi: "Cloud & DevSecOps" },
    status: { en: "Open Source · NT114.Q21", vi: "Mã nguồn mở · NT114.Q21" },
    repoUrl: "https://github.com/mhieudzvcl/NT114.Q21",
    summary: {
      en: "Six NestJS microservices + React storefront provisioned on AWS EKS via Terraform, gated by TFLint, tfsec, Checkov, SonarQube, and Trivy, synced with Argo CD/Kustomize, and benchmarked with k6.",
      vi: "Hệ thống 6 dịch vụ NestJS + React triển khai trên AWS EKS bằng Terraform, quét bảo mật tự động qua TFLint, tfsec, Checkov, SonarQube, Trivy, đồng bộ Argo CD và kiểm tải k6.",
    },
    highlightMetric: {
      en: "6 Microservices · Terraform EKS · 5 Security Gates",
      vi: "6 Microservices · Terraform EKS · 5 Lớp Quét CI",
    },
    architectureFlow: [
      "GitHub Actions CI → TFLint · tfsec · Checkov (IaC) + SonarQube + Trivy (Container)",
      "Terraform AWS EKS Modules → 6 NestJS Services + React Frontend + HPA + Ingress",
      "Argo CD + Kustomize GitOps Continuous Reconciliation",
      "Request Correlation (x-request-id) → Prometheus /metrics + Grafana + Loki + k6 Load Tests",
    ],
    details: {
      context: {
        en: "Built as a production-oriented DevSecOps reference platform demonstrating shift-left security scanning on both infrastructure code and container images before GitOps deployment.",
        vi: "Xây dựng như một kiến trúc tham chiếu DevSecOps hoàn chỉnh, tích hợp kiểm tra bảo mật từ sớm cho cả mã hạ tầng Terraform lẫn container trước khi triển khai GitOps.",
      },
      implementation: {
        en: [
          "Modularized AWS EKS infrastructure with Terraform and enforced automated CI checks: terraform fmt/validate, TFLint, tfsec, Checkov, SonarQube, and Trivy.",
          "Implemented 6 NestJS backend services behind an API Gateway with Swagger docs, Jest/Supertest API suites, and JSON structured logs carrying x-request-id correlation.",
          "Configured declarative Argo CD applications with Kustomize overlays, HPA scaling, auto-provisioned Grafana API latency dashboards, and k6 gateway load tests.",
        ],
        vi: [
          "Mô-đun hóa hạ tầng AWS EKS bằng Terraform và thiết lập cổng CI tự động gồm terraform validate, TFLint, tfsec, Checkov, SonarQube và Trivy.",
          "Triển khai 6 dịch vụ NestJS sau API Gateway với Swagger, kiểm thử tự động Jest/Supertest và log JSON gắn mã truy vết x-request-id.",
          "Cấu hình Argo CD kết hợp Kustomize, HPA, dashboard Grafana tự động đo độ trễ API từ Prometheus /metrics và kịch bản kiểm tải k6.",
        ],
      },
      outcomes: [
        { label: { en: "Services", vi: "Dịch vụ Backend" }, value: "6 NestJS + Gateway" },
        { label: { en: "IaC Security Gates", vi: "Kiểm tra IaC" }, value: "TFLint · tfsec · Checkov" },
        { label: { en: "GitOps Engine", vi: "Triển khai GitOps" }, value: "Argo CD + Kustomize" },
        { label: { en: "Load Testing", vi: "Kiểm thử tải" }, value: "k6 + Grafana" },
      ],
    },
    stack: [
      "AWS EKS",
      "Terraform",
      "Argo CD",
      "Kustomize",
      "Trivy",
      "Checkov & tfsec",
      "SonarQube",
      "Prometheus & Loki",
    ],
  },
  {
    id: "uit-go-microservices",
    index: "06",
    title: "UIT-Go — Cloud-Native Microservices",
    subtitle: {
      en: "Polyglot Ride-Hailing Platform (TypeScript + Go) on AWS ECS Fargate",
      vi: "Nền tảng Gọi xe Microservices Đa ngôn ngữ (TypeScript + Go) trên AWS ECS",
    },
    year: "2026",
    category: "cloud",
    categoryLabel: { en: "Cloud & DevSecOps", vi: "Cloud & DevSecOps" },
    status: { en: "Open Source · Cloud-Native", vi: "Mã nguồn mở · Cloud-Native" },
    repoUrl: "https://github.com/mhieudzvcl/UIT-Go-Cloud-Native-Microservices",
    summary: {
      en: "Event-driven ride-hailing microservices using Node.js/TypeScript and a high-throughput Go/Gin DriverService with Redis Geo indexing, Kafka-ready RabbitMQ event bus, and AWS ECS Fargate Terraform IaC.",
      vi: "Kiến trúc microservices gọi xe hướng sự kiện kết hợp Node.js/TypeScript và Go/Gin (Redis Geo), hàng đợi RabbitMQ sẵn sàng chuyển Kafka và hạ tầng Terraform trên AWS ECS Fargate.",
    },
    highlightMetric: {
      en: "Polyglot TS + Go · Redis Geo · ECS Fargate IaC",
      vi: "Đa ngôn ngữ TS + Go · Redis Geo · ECS Fargate",
    },
    architectureFlow: [
      "AWS ALB → User, Trip, Payment (Node.js/TS) + Driver (Go/Gin) + Notification (WebSocket)",
      "RabbitMQ Topic Exchange Event Bus (Kafka-Ready Abstraction Layer)",
      "Database-per-Service: RDS PostgreSQL Multi-AZ + ElastiCache Redis Geospatial",
      "Terraform Dev/Prod Modules · Zero-Trust VPC · STRIDE Threat Model · SLO Runbooks",
    ],
    details: {
      context: {
        en: "Designed around Database-per-Service isolation, real-time geospatial driver matching, and AWS Well-Architected operational pillars (Reliability, Security, Observability, FinOps).",
        vi: "Thiết kế theo nguyên tắc Database-per-Service, ghép chuyến theo tọa độ thời gian thực và đáp ứng đầy đủ các trụ cột vận hành cloud (HA, bảo mật, observability, FinOps).",
      },
      implementation: {
        en: [
          "Built 5 domain services including a Go/Gin DriverService backed by Redis Geospatial queries (O(N+log(M))) and WebSocket real-time notifications.",
          "Abstracted asynchronous messaging over RabbitMQ Topic Exchanges so migrating to Apache Kafka requires zero business-logic edits.",
          "Authored reusable Terraform modules (VPC, Multi-AZ RDS, ElastiCache, ECS Fargate auto-scaling) with STRIDE threat modeling, k6 scripts, and FinOps budget alerts.",
        ],
        vi: [
          "Xây dựng 5 dịch vụ chuyên biệt gồm DriverService viết bằng Go/Gin kết hợp Redis Geo và dịch vụ thông báo WebSocket thời gian thực.",
          "Thiết kế lớp trừu tượng Event Bus trên RabbitMQ giúp chuyển đổi sang Apache Kafka mà không cần sửa logic nghiệp vụ.",
          "Viết các module Terraform tái sử dụng (VPC Zero-Trust, RDS Multi-AZ, ElastiCache, ECS Fargate Auto-Scaling) kèm phân tích STRIDE, runbook SLO và kiểm tải k6.",
        ],
      },
      outcomes: [
        { label: { en: "Services", vi: "Kiến trúc dịch vụ" }, value: "5 Polyglot Services" },
        { label: { en: "Geo Lookup", vi: "Tìm tài xế gần" }, value: "Go + Redis Geo" },
        { label: { en: "Failover RTO", vi: "Khôi phục Multi-AZ" }, value: "60–120s RDS HA" },
        { label: { en: "Orchestration", vi: "Điều phối Cloud" }, value: "AWS ECS Fargate" },
      ],
    },
    stack: [
      "TypeScript",
      "Go (Gin)",
      "RabbitMQ",
      "Redis Geo",
      "PostgreSQL",
      "AWS ECS Fargate",
      "Terraform",
      "Docker",
    ],
  },
  {
    id: "faas-rl-prewarming",
    index: "07",
    title: "FaaS RL Prewarming (PPO)",
    subtitle: {
      en: "Online Reinforcement Learning Controller for Serverless Cold-Start Mitigation",
      vi: "Tác tử Học tăng cường (PPO) Làm ấm trước Hàm Serverless OpenFaaS",
    },
    year: "2026",
    category: "ai",
    categoryLabel: { en: "AI & Cloud Systems", vi: "AI & Hệ thống Cloud" },
    status: { en: "Open Source · Applied RL", vi: "Mã nguồn mở · Applied RL" },
    repoUrl: "https://github.com/Ragingsnake/faas-rl-prewarming-ppo",
    summary: {
      en: "Online Proximal Policy Optimization (PPO) scaling agent querying real Prometheus & OpenFaaS CE metrics to proactively pre-warm function replicas before traffic spikes cause cold-start latency.",
      vi: "Tác tử học tăng cường PPO đọc metric thời gian thực từ Prometheus và OpenFaaS CE để chủ động khởi tạo trước replica, giảm độ trễ cold-start khi lưu lượng tăng đột biến.",
    },
    highlightMetric: {
      en: "Online PPO Agent · OpenFaaS CE · Locust Matrix",
      vi: "PPO Trực tuyến · OpenFaaS CE · Ma trận Locust",
    },
    architectureFlow: [
      "Locust Traffic Profiles (stable_low · stable_high · gradual_ramp · sudden_spike)",
      "Prometheus Real-Time RPS & Latency + OpenFaaS CE Available Replicas",
      "Online PPO Control Loop → Action Space [-2, -1, 0, +1, +2] with Safe Clamping (1..5)",
      "Automated Active vs Inactive Case Matrix Evaluation & 4-Panel Telemetry Charts",
    ],
    details: {
      context: {
        en: "Reactive autoscalers lag behind bursty serverless traffic. This controller runs a closed-loop PPO agent directly against OpenFaaS CE and Prometheus telemetry with fair active-vs-baseline evaluation.",
        vi: "Các cơ chế autoscaling phản ứng chậm trước đột biến tải serverless. Hệ thống dùng vòng lặp điều khiển PPO trực tiếp trên OpenFaaS CE và Prometheus kèm quy trình đối chứng công bằng.",
      },
      implementation: {
        en: [
          "Built an HTTP-controlled RL scaling loop querying live RPS, latency, and container replica counts from Prometheus and OpenFaaS APIs.",
          "Implemented runtime mode toggles (active vs inactive baseline) and learning freeze controls to prevent online drift during benchmark comparisons.",
          "Automated 4-scenario Locust load test matrices with multi-panel latency, warm-vs-cold capacity, queue overflow, and replica charts.",
        ],
        vi: [
          "Xây dựng vòng lặp điều khiển RL qua HTTP đọc trực tiếp RPS, độ trễ và số replica thật từ Prometheus và OpenFaaS API.",
          "Tích hợp chuyển đổi chế độ active/baseline và bật tắt học trực tuyến để đảm bảo so sánh kịch bản tải không bị trôi chính sách.",
          "Tự động hóa bộ kiểm tải Locust 4 kịch bản và xuất đồ thị 4 khung theo dõi độ trễ, tải ấm/lạnh, hàng đợi và số container.",
        ],
      },
      outcomes: [
        { label: { en: "Algorithm", vi: "Thuật toán" }, value: "Online PPO" },
        { label: { en: "Action Space", vi: "Không gian hành động" }, value: "[-2 .. +2] Replicas" },
        { label: { en: "Load Scenarios", vi: "Kịch bản kiểm tải" }, value: "4 Locust Cases" },
        { label: { en: "Telemetry", vi: "Nguồn đo đạc" }, value: "Prometheus + OpenFaaS" },
      ],
    },
    stack: [
      "Python",
      "PPO (RL)",
      "OpenFaaS",
      "Prometheus",
      "Locust",
      "Bash",
    ],
  },
  {
    id: "sdn-access-control",
    index: "08",
    title: "SDN Dynamic Access Control System",
    subtitle: {
      en: "Programmable OpenFlow 1.3 Security Policy Enforcement with Ryu & Mininet",
      vi: "Kiểm soát Truy cập Động trong Mạng Khả lập trình SDN (Ryu & Mininet)",
    },
    year: "2026",
    category: "network",
    categoryLabel: { en: "Networking & Security", vi: "Mạng & Bảo mật" },
    status: { en: "Open Source · NT541.Q21", vi: "Mã nguồn mở · NT541.Q21" },
    repoUrl:
      "https://github.com/mhieudzvcl/NT541.Q21-Programmable_Network_Technology",
    summary: {
      en: "Ryu SDN Controller application dynamically pushing OpenFlow 1.3 rules on Open vSwitch to mitigate DDoS floods, enforce time-based ACLs, block MAC/IP spoofing, quarantine port scanners, and gate NAC hosts.",
      vi: "Ứng dụng điều khiển Ryu SDN tự động đẩy luật OpenFlow 1.3 xuống Open vSwitch để chặn DDoS, áp dụng ACL theo khung giờ, chống giả mạo MAC/IP, cách ly quét cổng và kiểm soát NAC.",
    },
    highlightMetric: {
      en: "5 Real-Time Security Scenarios · OpenFlow 1.3",
      vi: "5 Kịch bản Bảo mật Thời gian thực · OpenFlow 1.3",
    },
    architectureFlow: [
      "Mininet Topology + Open vSwitch (OpenFlow 1.3) + Simulated Auth Server",
      "Ryu SDN Controller (Traffic Monitor + Dynamic ACL Manager + REST API)",
      "Automated Flow Rule Enforcement: DDoS Drop · Time ACL · Spoofing Block · Quarantine · NAC",
    ],
    details: {
      context: {
        en: "Developed for Programmable Network Technology (NT541.Q21) to replace static switch ACLs with automated, telemetry-driven OpenFlow enforcement.",
        vi: "Phát triển cho học phần Công nghệ Mạng Khả lập trình (NT541.Q21) nhằm thay thế ACL tĩnh bằng cơ chế đẩy luật OpenFlow tự động theo lưu lượng thời gian thực.",
      },
      implementation: {
        en: [
          "Engineered modular Ryu controller apps for 5 real-time defense scenarios: ICMP/SYN flood rate limiting (60s auto-drop), business-hours guest ACL, MAC/IP spoofing port block, port-scan quarantine, and NAC captive portal.",
          "Exposed a controller REST API and automated shell test harnesses to validate Open vSwitch flow tables under live attack traffic.",
        ],
        vi: [
          "Xây dựng các module điều khiển Ryu cho 5 kịch bản: chống ICMP/SYN flood (tự chặn 60 giây), ACL theo giờ hành chính, phát hiện giả mạo MAC/IP, cách ly host quét cổng và xác thực NAC.",
          "Cung cấp REST API điều khiển kèm bộ script kiểm thử tự động xác minh bảng flow Open vSwitch dưới lưu lượng tấn công.",
        ],
      },
      outcomes: [
        { label: { en: "Security Scenarios", vi: "Kịch bản bảo vệ" }, value: "5 Automated" },
        { label: { en: "Protocol", vi: "Giao thức" }, value: "OpenFlow 1.3" },
        { label: { en: "Data Plane", vi: "Tầng chuyển tiếp" }, value: "Open vSwitch" },
        { label: { en: "Control Plane", vi: "Bộ điều khiển" }, value: "Ryu + REST API" },
      ],
    },
    stack: [
      "Python",
      "Ryu SDN",
      "OpenFlow 1.3",
      "Mininet",
      "Open vSwitch",
      "Network Security",
    ],
  },
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    index: "01",
    domain: {
      en: "Cloud & Orchestration",
      vi: "Cloud & Điều phối Container",
    },
    items: [
      "AWS (EC2, S3, IAM, VPC, EKS, ECS Fargate, RDS)",
      "Azure",
      "CMC Cloud",
      "Kubernetes",
      "Docker",
      "Helm",
      "Envoy Gateway",
      "KEDA & HPA",
    ],
  },
  {
    index: "02",
    domain: {
      en: "IaC, GitOps & DevSecOps",
      vi: "IaC, GitOps & DevSecOps",
    },
    items: [
      "Terraform",
      "Ansible",
      "Argo CD",
      "Kustomize",
      "GitHub Actions",
      "Git",
      "HashiCorp Vault HA & ESO",
      "SonarQube",
      "Trivy",
      "Checkov & tfsec",
    ],
  },
  {
    index: "03",
    domain: {
      en: "Networking, Security & OS",
      vi: "Mạng, Bảo mật & Hệ điều hành",
    },
    items: [
      "Palo Alto VM-Series (PAN-OS 11, HA1/HA2, XML API)",
      "Cisco IOS",
      "Ryu SDN / OpenFlow",
      "Linux (Ubuntu, CentOS)",
      "Windows Server",
      "VMware & Vagrant",
      "TCP/IP, Routing, NAT, iptables/ufw",
    ],
  },
  {
    index: "04",
    domain: {
      en: "Observability & Messaging",
      vi: "Giám sát & Hàng đợi Tin nhắn",
    },
    items: [
      "Prometheus",
      "Grafana",
      "Loki & Grafana Alloy",
      "Alertmanager",
      "Zabbix",
      "Apache Kafka",
      "RabbitMQ",
      "k6 Load Testing",
    ],
  },
  {
    index: "05",
    domain: {
      en: "AI, Deep Learning & AIOps",
      vi: "AI, Deep Learning & AIOps",
    },
    items: [
      "PyTorch",
      "Computer Vision (U-Net, Scale-MAE ViT)",
      "Scikit-Learn",
      "OpenCV",
      "Sentence-Transformers & HDBSCAN",
      "Hugging Face & QLoRA",
      "Gemini / OpenAI / Ollama",
      "Streamlit & Jupyter",
    ],
  },
  {
    index: "06",
    domain: {
      en: "Languages & Databases",
      vi: "Ngôn ngữ & Cơ sở dữ liệu",
    },
    items: [
      "Python",
      "Bash",
      "Go",
      "TypeScript & JavaScript",
      "C / C++",
      "C#",
      "Java",
      "PostgreSQL",
      "Redis (Geo)",
      "MySQL & MongoDB",
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    name: "AWS Certified Cloud Practitioner",
    code: "CLF",
    issuer: "Amazon Web Services",
    status: "earned",
    badgeText: { en: "EARNED", vi: "ĐÃ ĐẠT" },
    detail: {
      en: "Foundational cloud architecture, security, billing & AWS core services",
      vi: "Kiến trúc nền tảng AWS, bảo mật, vận hành và các dịch vụ cloud cốt lõi",
    },
  },
  {
    name: "AWS Certified AI Practitioner",
    code: "AIF",
    issuer: "Amazon Web Services",
    status: "earned",
    badgeText: { en: "EARNED", vi: "ĐÃ ĐẠT" },
    detail: {
      en: "Applied AI/ML, Generative AI foundations, responsible AI on AWS",
      vi: "Nền tảng AI/ML ứng dụng, Generative AI và triển khai AI có trách nhiệm trên AWS",
    },
  },
  {
    name: "TOEIC Listening & Reading",
    code: "890 / 990",
    issuer: "ETS",
    status: "earned",
    badgeText: { en: "2025", vi: "2025" },
    detail: {
      en: "Strong technical documentation reading & international team fluency",
      vi: "Đọc hiểu tài liệu kỹ thuật và giao tiếp chuyên môn tiếng Anh thành thạo",
    },
  },
  {
    name: "TOEIC Speaking & Writing",
    code: "340 / 400",
    issuer: "ETS",
    status: "earned",
    badgeText: { en: "2026", vi: "2026" },
    detail: {
      en: "Clear technical presentation, incident reporting & written communication",
      vi: "Thuyết trình kỹ thuật, viết báo cáo sự cố và trao đổi tiếng Anh rõ ràng",
    },
  },
  {
    name: "AWS Certified Solutions Architect – Associate",
    code: "SAA-C03",
    issuer: "Amazon Web Services",
    status: "preparing",
    badgeText: { en: "PREPARING · JAN 2027", vi: "ĐANG ÔN · 01/2027" },
    detail: {
      en: "Resilient, high-performing, secure & cost-optimized AWS architectures",
      vi: "Thiết kế kiến trúc AWS chịu lỗi, hiệu năng cao, bảo mật và tối ưu chi phí",
    },
  },
  {
    name: "AWS Certified CloudOps Engineer – Associate",
    code: "SOA-C03",
    issuer: "Amazon Web Services",
    status: "preparing",
    badgeText: { en: "PREPARING · JAN 2027", vi: "ĐANG ÔN · 01/2027" },
    detail: {
      en: "Cloud operations, monitoring, automation, incident response & compliance",
      vi: "Vận hành hệ thống cloud, giám sát, tự động hóa và xử lý sự cố",
    },
  },
];

export const NAV_SECTIONS = [
  { id: "overview", index: "01", label: { en: "Overview", vi: "Tổng quan" } },
  { id: "experience", index: "02", label: { en: "Experience", vi: "Kinh nghiệm" } },
  { id: "projects", index: "03", label: { en: "Projects", vi: "Dự án" } },
  { id: "stack", index: "04", label: { en: "Tech Stack", vi: "Kỹ năng" } },
  {
    id: "credentials",
    index: "05",
    label: { en: "Credentials", vi: "Chứng chỉ & Học vấn" },
  },
  { id: "contact", index: "06", label: { en: "Contact", vi: "Liên hệ" } },
];
