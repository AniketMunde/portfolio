/**
 * Public portfolio content. Keep unapproved assets and local paths out of this file.
 * @typedef {{kind: 'mp4'|'youtube'|'drive', url: string, aspectRatio?: string}} Demo
 * @typedef {{id:string,title:string,subtitle:string,description:string,stack:string[],repo:string|null,image:string|null,imageSmall?:string,alt:string,caption:string,status?:string,note?:string,highlight:{value:string,context:string},insight:{title:string,body:string}}} Project
 * @typedef {{dates:string,role:string,organization:string,location:string,description?:string,academicFocus?:string,thesis?:string,certificate?:string}} TimelineEntry
 */
export const profile = {
  name: 'Aniket Munde', title: 'AI Research & Systems Engineer', location: 'Hof, Germany',
  intro: 'I’m an AI researcher and engineer with a master’s degree in Artificial Intelligence and Robotics and a background in Electrical Engineering. My research at DLR focused on foundation-model optimization, multimodal evaluation, and transportation forecasting. I explore how AI models can become more efficient, reliable, and practical under real-world constraints. My work spans foundation models, multimodal intelligence, predictive maintenance, edge AI, and autonomous systems. I combine scientific research with hands-on engineering, turning ideas into working AI systems through rigorous experimentation, model optimization, and end-to-end implementation.',
  photo: 'assets/aniket-640.webp', photoSmall: 'assets/aniket-400.webp', cv: 'assets/aniket-munde-cv.pdf',
  email: 'aniketmunde400@gmail.com', github: 'https://github.com/AniketMunde',
  linkedin: 'https://www.linkedin.com/in/munde-aniket/', researchgate: 'https://www.researchgate.net/profile/Aniket-Munde-2',
  scholar: 'https://scholar.google.com/citations?user=Pd3evIoAAAAJ&hl=en',
};
/** @type {Project[]} */
export const projects = [
  { id: 'factorygraph', title: 'FactoryGraph AI', subtitle: 'Industrial predictive maintenance & AI systems engineering',
    description: 'FactoryGraph AI is an end-to-end industrial AI research platform that predicts machine-failure risk and connects predictions with historical sensor data and maintenance records to support better decision-making. Using Microsoft’s synthetic predictive-maintenance dataset, I evaluated traditional machine learning against advanced tabular and time-series foundation models, retained the simpler approach when added complexity showed no clear benefit, and built an interactive dashboard for investigating machine risks and supporting evidence.',
    stack: ['LightGBM', 'Chronos-2', 'Kumo', 'Neo4j', 'FastAPI', 'Next.js'], repo: 'https://github.com/AniketMunde/FactoryGraph-AI-Showcase', image: 'assets/factorygraph-cover-final-1200.webp', imageSmall: 'assets/factorygraph-cover-final-640.webp',
    alt: 'Supplied FactoryGraph AI cover illustrating predictive maintenance, historical evidence, and the operations console', caption: 'Supplied project cover · illustrative interface', note: 'Synthetic historical evaluation; no industrial deployment validation.',
    highlight: { value: '0.9955 average precision', context: 'Calibrated LightGBM · held-out synthetic evaluation' },
    insight: { title: 'Do foundation models always outperform classical ML?', body: 'The useful question was whether extra model complexity improved the maintenance decision. I compared a calibrated LightGBM baseline with tabular and time-series foundation-model components, then tested graph and temporal feature fusion through controlled ablations. The fusion replacement did not meet its paired event-recall acceptance criterion, so LightGBM remained the predictor. Forecasts and graph evidence still provide investigation context. The lesson: keep the stronger baseline and report negative results, within the limits of synthetic historical data.' } },
  { id: 'medchange', title: 'MedChange-VLM', subtitle: 'Resource-efficient multimodal foundation-model inference',
    description: 'An independently developed AI framework that compares chest X-rays taken at different times to identify changes in medical findings. It combines two complementary foundation models with custom classification and uncertainty-aware decision-making, running locally on a GPU with just 6 GB of memory. Rather than forcing predictions, the system can flag uncertain findings for human review.',
    stack: ['PyTorch', 'BiomedCLIP', 'Qwen2.5-VL', '4-bit inference', 'FastAPI'], repo: 'https://github.com/AniketMunde/MedChange-VLM', image: 'assets/medchange-cover-final-1200.webp', imageSmall: 'assets/medchange-cover-final-640.webp',
    alt: 'Supplied MedChange-VLM concept cover with an illustrative chest X-ray and report interface', caption: 'Supplied concept cover · research prototype', note: 'Research prototype only. Not for diagnosis, treatment, or patient-care decisions.',
    highlight: { value: '6 GB GPU memory', context: 'Local multimodal inference · four-bit Qwen2.5-VL' },
    insight: { title: 'When 89% accuracy hides a failed model.', body: 'A historical QLoRA experiment reached 89.1% accuracy on a 100-pair temporal evaluation subset, yet recall for new, persistent, and resolved findings was zero. The adapter had collapsed toward the majority absent state. Per-class evaluation exposed what the aggregate score concealed, so I excluded that adapter from the default inference pipeline. MedChange instead combines the base foundation models with custom temporal classifiers and uncertainty-aware evidence fusion. This experimental result is not the accuracy of the current framework or evidence of clinical reliability.' } },
  { id: 'edgesense', title: 'EdgeSense AI Systems Lab', subtitle: 'Resource-efficient acoustic intelligence for edge devices', status: 'In Development',
    description: 'An ongoing AI research and engineering project exploring efficient machine-learning systems for resource-constrained hardware. I developed industrial sound-anomaly detection pipelines and a separate Transformer inference prototype, focusing on reproducible experiments, attention mechanisms, KV caching, and CPU/GPU performance. The acoustic detectors remain experimental, while the Transformer is an untrained architecture used to study inference efficiency.',
    stack: ['Python', 'PyTorch', 'Acoustic modeling', 'KV cache', 'CPU / GPU profiling'], repo: null, image: 'assets/edgesense-cover-final-1200.webp', imageSmall: 'assets/edgesense-cover-final-640.webp',
    alt: 'Supplied EdgeSense AI concept cover illustrating acoustic analysis and a proposed future architecture', caption: 'Supplied concept cover · includes future research directions', note: 'Acoustic detectors are experimental. The inference Transformer is separate and untrained.',
    highlight: { value: 'Acoustics + inference research', context: 'Separate experimental tracks · ongoing development' },
    insight: { title: 'Building resource-efficient acoustic models from scratch.', body: 'The acoustic work connects signal preprocessing, custom neural architectures, training objectives, and evaluation at the recording level. A functioning training pipeline alone does not demonstrate useful anomaly detection, so model discrimination and baseline comparisons remain central. In a separate track, an untrained causal Transformer lets me inspect attention, KV-cache behavior, and CPU/GPU execution without conflating implementation correctness with learned intelligence. These are distinct experiments; the concept cover’s broader Transformer-based acoustic architecture represents a research direction, not a validated deployed system.' } },
  { id: 'manufacturing', title: 'Agentic RL Manufacturing', subtitle: 'Adaptive task planning & autonomous manufacturing simulation',
    description: 'An intelligent manufacturing simulation platform that explores how autonomous robots can plan, navigate and adapt to changing factory environments. The project combines reinforcement learning, world models and predictive planning to evaluate different decision-making strategies. An interactive 2D/3D application visualizes robot movements, obstacle avoidance, task execution and performance. Through systematic experimentation, the project identifies the most reliable and computationally efficient approach for the tested manufacturing scenarios.',
    stack: ['Gymnasium', 'A* / PPO / MPC', 'FastAPI', 'React', 'Three.js'], repo: 'https://github.com/AniketMunde/Agentic-RL-Manufacturing', image: 'assets/manufacturing-cover-final-1200.webp', imageSmall: 'assets/manufacturing-cover-final-640.webp',
    alt: 'Supplied Agentic Manufacturing cover illustrating factory simulation, controller comparison, and predictive planning', caption: 'Supplied project cover · illustrative simulation', note: 'Simulation only. No physical robot or industrial safety validation.',
    highlight: { value: 'Interactive 2D / 3D simulation', context: 'Task planning, recorded trajectories & mission recovery' },
    insight: { title: 'Learning versus reliable execution.', body: 'The application separates the controller that executes a mission from experiments that investigate learned behavior. A* remains the operational default for supported grid missions; PPO is limited to compatible trained curricula, while world-model and predictive-planning experiments have their own acceptance boundaries. Later comparisons did not establish added decision value from risk-aware planning, and A* required much less computation. The 2D and 3D views replay the same canonical states. Recovery preserves mission progress and costs rather than hiding failure by restarting a scenario.' } },
  { id: 'compress', title: 'Compress-then-Deploy', subtitle: 'Foundation model optimization & efficient inference engineering',
    description: 'An evidence-driven AI research platform connecting scientific literature with foundation model compression, parameter-efficient fine-tuning, benchmarking, and local deployment. I developed an integrated engineering workbench to evaluate pruning, quantization, LoRA, and QLoRA under explicit quality and resource constraints, with independent evaluation, reproducible experiments, and verified deployment artifacts.',
    stack: ['PyTorch', 'Transformers', 'CUDA', 'LoRA/QLoRA', 'GGUF', 'llama.cpp', 'RAG', 'FastAPI', 'Gradio'], repo: 'https://github.com/AniketMunde/Compress-then-deploy', image: 'assets/compress-cover-final-1200.webp', imageSmall: 'assets/compress-cover-final-640.webp',
    alt: 'Supplied Compress-then-Deploy cover showing research, model optimization, evaluation, and local deployment', caption: 'Supplied project cover · optimization pipeline', note: 'Controlled local model evaluation; broader architecture-level validation remains ongoing.',
    highlight: { value: '61.1% model file-size reduction', context: 'Q4 GGUF · +4.81% independent test perplexity' },
    insight: { title: 'How far can we compress a foundation model without sacrificing its usability?', body: 'The central engineering challenge was determining which optimization strategies deliver meaningful resource savings while preserving model quality. I evaluated structured pruning, weight sparsification, GGUF quantization, and GPU-based LoRA and QLoRA recovery using independent quality measurements.\n\nThe selected four-bit artifact achieved a 61.1% file-size reduction, from 270.89 MB to 105.45 MB, with a 4.81% increase in test perplexity. Aggressive pruning and sparsification candidates that failed quality constraints were rejected.\n\nThe key lesson: effective model compression is a constrained optimization problem involving architecture, numerical precision, model quality, and deployment requirements—not simply reducing parameter counts.' } },
];
// Approved public demos only. The development server supplies local recordings separately.
/** @type {Record<string, Demo>} */
export const videos = {
  compress: { kind: 'drive', url: 'https://drive.google.com/file/d/1RKzQ3e3crYW-ij_RpiSs_kFTCsB6M-Gs/preview', aspectRatio: '16 / 9' },
  factorygraph: { kind: 'drive', url: 'https://drive.google.com/file/d/1tPoqI9Y18MBTBSjRwqyamhXHazeECDbY/preview', aspectRatio: '1904 / 908' },
  medchange: { kind: 'drive', url: 'https://drive.google.com/file/d/1rtnBEnr-WwH34Q5W3sdsKHJI_xpl7_6k/preview', aspectRatio: '1890 / 896' },
  manufacturing: { kind: 'drive', url: 'https://drive.google.com/file/d/1k6g_rojrpaF1-crymndVHMR-yineRUpD/preview', aspectRatio: '1888 / 894' },
};
export const additionalProjects = [
  { title: 'JobCopilot AI', description: 'A multi-agent platform for job discovery, matching, and career intelligence.', stack: ['FastAPI', 'LangGraph', 'RAG'], repo: 'https://github.com/AniketMunde/jobcopilot-ai' },
  { title: 'VLM Evaluation on UML Diagrams', description: 'A shared evaluation pipeline for diagram understanding, semantic search, and question answering.', stack: ['Qwen2-VL', 'LLaVA-1.6', 'Kosmos-2'], repo: 'https://github.com/AniketMunde/Evalution-of-Vision-Language-Models-on-UML-Diagram-' },
  { title: 'Quality Inspection with Niryo Ned2', description: 'Visual defect detection and classification integrated with a robotic pick-and-sort workflow.', stack: ['YOLOv8', 'MobileNet-SSD', 'OpenCV'], repo: 'https://github.com/AniketMunde/Quality-Inspection-using-Niryo' },
  { title: 'Document Intelligence Assistant', description: 'Retrieval-augmented question answering over PDFs with open-weight language models.', stack: ['LangChain', 'Falcon-7B', 'ChromaDB'], repo: 'https://github.com/AniketMunde/PDF-RAG-Chatbot-using-Hugging-Face-LangChain' },
  { title: 'Credit Card Approval Prediction', description: 'Classical tabular classification with explanations of individual model predictions.', stack: ['Scikit-learn', 'SHAP', 'LIME'], repo: 'https://github.com/AniketMunde/Credit-card-approval-using-machine-learning-and-data-mining-' },
];
export const research = {
  title: 'Structured Pruning and Lightweight Adaptation of Foundation Models for Resource-Efficient Earth Observation',
  authors: 'Aniket Ramchandra Munde, Kartheek Kumar Reddy Nareddy, Julia Niebling',
  venue: 'GroundLM Workshop · EMNLP 2026', status: 'Published · ACL Anthology · October 2026',
  affiliation: 'DLR Institute of Data Science · Hof University of Applied Sciences',
  summary: 'How much of a foundation model can we remove before useful capability is lost? This work compares removing whole Transformer layers with reducing model width, then studies LoRA-based recovery. Experiments span language and vision-language models and extend to TerraMind for Earth observation, measuring task quality alongside latency and GPU memory.',
  contributions: ['A systematic comparison of depth and width pruning across model families and scales.', 'Evaluation of reasoning sensitivity and lightweight post-pruning adaptation.', 'An Earth observation case study with TerraMind, EuroSAT, and BigEarthNet.'],
  paper: 'https://aclanthology.org/2026.groundlm-1.27/', poster: null, posterThumbnail: null, repository: null,
};
export const thesis = {
  title: 'Structured Pruning of Large Language Models',
  subtitle: 'Empirical Evaluation of Depth and Width Pruning with Dependency-Aware Design and Failure Analysis',
  institution: 'Hof University of Applied Sciences', date: 'June 2026',
  url: 'https://elib.dlr.de/228756/1/Aniket_Munde_Masters_Thesis.pdf',
  description: 'An empirical study of depth and width pruning, dependency-aware implementation, and failure analysis. Evaluates model quality and computational efficiency, with lightweight adaptation for post-pruning recovery. Master’s thesis; separate from the workshop publication.',
};
export const expertise = [
  { title: 'Foundation models & multimodal AI', detail: 'Transformers · Large language models · Vision-language models · Representation learning · Multimodal evaluation' },
  { title: 'Model compression & adaptation', detail: 'Structured depth and width pruning · Quantization · LoRA / QLoRA · Knowledge distillation · Parameter-efficient fine-tuning' },
  { title: 'Inference systems & experiments', detail: 'vLLM · GPU memory profiling · Latency and throughput benchmarking · Continuous batching experiments · KV-cache management experiments' },
  { title: 'Agentic AI & knowledge systems', detail: 'RAG · LangChain · LangGraph · Tool calling · Agent orchestration · Hybrid retrieval · Knowledge grounding' },
  { title: 'Autonomous systems & simulation', detail: 'Reinforcement-learning experiments · PPO · Gymnasium · A* path planning · Robotics simulation · Execution monitoring and recovery' },
  { title: 'Applied ML & evaluation', detail: 'LightGBM · Time-series forecasting · Acoustic anomaly detection experiments · Temporal validation · Knowledge graphs · Statistical evaluation' },
  { title: 'Computer vision & visual intelligence', detail: 'YOLO · MobileNet SSD · OpenCV · Image classification · Object detection · Visual inspection · Diagram understanding' },
  { title: 'Software & AI systems engineering', detail: 'Python · PyTorch · FastAPI · React · TypeScript · SQL · Git · Docker · pytest · API design' },
  { title: 'Engineering & research foundations', detail: 'Electrical engineering · Control systems · Signal processing · MATLAB / Simulink · HPC / SLURM · Ablation studies · Failure analysis · Reproducible experiments' },
];
export const researchInterests = [
  'Hardware–software co-design',
  'FPGA-based AI acceleration',
  'Adaptive NPU and ASIC architectures',
  'Efficient foundation model training',
  'Distributed inference systems',
  'Resource-constrained and edge AI',
  'Capability-aware model optimization',
  'Reliable reasoning and agentic systems',
];
/** @type {TimelineEntry[]} */
export const experience = [
  { dates: 'Sep 2025 – May 2026', role: 'AI Research Assistant — LLM System Optimization', organization: 'German Aerospace Center (DLR)', location: 'Institute of Data Science · Jena, Germany', description: 'Research on language and multimodal foundation models, structured depth and width pruning, low-precision inference, and parameter-efficient adaptation. Investigated architectural dependencies, reasoning capability trade-offs, computational efficiency, and post-pruning recovery through reproducible experiments.' },
  { dates: 'Apr 2025 – Jul 2025', role: 'AI Research Assistant — ML & Transformer Systems', organization: 'German Aerospace Center (DLR)', location: 'Air Transport Department · Hamburg, Germany', description: 'Developed machine-learning forecasting approaches and reproducible preprocessing pipelines for spatiotemporal transportation datasets, supporting data-driven modelling and systematic performance evaluation.' },
  { dates: 'Aug 2021 – Aug 2022', role: 'Application Development Associate', organization: 'Accenture Solutions Pvt. Ltd.', location: 'Pune, India', description: 'Contributed to Python-based workflow automation and enterprise application support in collaboration with SAP Basis and ABAP teams, developing experience in enterprise systems, operational workflows, and cross-functional software engineering.' },
];
/** @type {TimelineEntry[]} */
export const education = [
  { dates: 'Mar 2024 – Jun 2026', role: 'M.Sc. Artificial Intelligence and Robotics', organization: 'Hof University of Applied Sciences', location: 'Hof, Germany', academicFocus: 'Machine learning, deep learning, robotics, autonomous systems, computer vision, and intelligent decision-making.', thesis: 'Structured Pruning of Large Language Models: Empirical Evaluation of Depth and Width Pruning with Dependency-Aware Design and Failure Analysis.' },
  { dates: 'Mar 2023 – Feb 2024', role: 'Preparation for Higher Education in Germany', organization: 'Independent academic preparation', location: 'India', description: 'Prepared for postgraduate studies through IELTS, academic documentation and admission requirements; began applying to German universities in October 2023.' },
  { dates: 'Aug 2022 – Mar 2023', role: 'Core and Advanced Python Programming — Full-Time Training', organization: 'Corecode Programming Academy', location: 'India', certificate: 'assets/python-course-certificate.pdf', description: 'Completed a seven-month full-time course covering Python, object-oriented programming, MySQL, data analysis, introductory machine learning and deep learning, Flask and Django, and a final web-framework project.' },
  { dates: 'Jun 2017 – Jul 2021', role: 'B.E. Electrical Engineering', organization: 'University of Pune', location: 'Pune, India', academicFocus: 'Electrical systems, control engineering, signal processing, digital electronics, and mathematical modelling.', thesis: 'Speed Control of a BLDC Motor Using MATLAB/Simulink.' },
];
export const previousResearch = [
  {title: 'Evaluation of Vision Language Model on UML Diagrams', url: 'https://www.researchgate.net/publication/388499054_Evaluation_of_Vision_Language_Model_on_UML_Diagrams'},
  {title: 'Quality Inspection using Niryo Robot', url: 'https://www.researchgate.net/publication/388887146_Quality_Inspection_using_Niryo_robot'},
  {title: 'Credit Card Approval Prediction using Data Mining and Machine Learning', url: 'https://www.researchgate.net/publication/388556957_Credit_Card_Approval_Prediction_using_Data_Mining_and_Machine_Learning'},
  {title: 'RPA Integration with Artificial Intelligence in Business', url: 'https://www.researchgate.net/publication/388921754_RPA_Integration_with_Artificial_Intelligence_in_Business'},
];
