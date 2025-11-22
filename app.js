// ==========================================
// Kaggle Learning Website - JavaScript
// ==========================================

// 数据存储
const STORAGE_KEY = 'kaggle_learning_progress';

// 每日计划数据
const weeklyPlans = {
    1: [
        {
            day: 1,
            topic: 'Python 基础 - 变量与数据类型',
            duration: '2-3小时',
            tasks: [
                '安装 Python 环境（推荐 Anaconda）',
                '学习变量命名规则与数据类型',
                '练习：完成 10 道基础变量练习',
                '阅读：Kaggle Learn - Python 课程第1章'
            ]
        },
        {
            day: 2,
            topic: 'Python 基础 - 运算符与条件语句',
            duration: '2-3小时',
            tasks: [
                '学习算术、比较、逻辑运算符',
                '掌握 if-elif-else 条件判断',
                '练习：编写简单的计算器程序',
                '完成 Kaggle Learn 相关练习'
            ]
        },
        {
            day: 3,
            topic: 'Python 基础 - 循环与列表',
            duration: '2-3小时',
            tasks: [
                '学习 for 循环和 while 循环',
                '掌握列表的创建、索引、切片',
                '学习列表推导式',
                '练习：用循环解决实际问题'
            ]
        },
        {
            day: 4,
            topic: 'Python 基础 - 字典与函数',
            duration: '2-3小时',
            tasks: [
                '学习字典的操作方法',
                '掌握函数定义与调用',
                '理解参数传递和返回值',
                '练习：编写数据处理函数'
            ]
        },
        {
            day: 5,
            topic: 'NumPy 入门 - 数组基础',
            duration: '2-3小时',
            tasks: [
                '安装 NumPy 库',
                '学习数组创建方法',
                '掌握数组索引和切片',
                '练习：创建并操作多维数组'
            ]
        },
        {
            day: 6,
            topic: 'NumPy 进阶 - 数组运算',
            duration: '2-3小时',
            tasks: [
                '学习数组运算和广播机制',
                '掌握常用数学函数',
                '学习数组聚合操作',
                '练习：用 NumPy 进行数据计算'
            ]
        },
        {
            day: 7,
            topic: '周末复习与实践',
            duration: '3-4小时',
            tasks: [
                '回顾本周学习内容',
                '完成 Kaggle Python 课程测验',
                '在 Kaggle Notebook 上练习',
                '整理学习笔记'
            ]
        }
    ],
    2: [
        {
            day: 8,
            topic: 'Pandas 入门 - Series 与 DataFrame',
            duration: '2-3小时',
            tasks: [
                '学习 Series 数据结构',
                '掌握 DataFrame 创建方法',
                '练习数据选择与过滤',
                '阅读 Kaggle Pandas 课程'
            ]
        },
        {
            day: 9,
            topic: 'Pandas 数据读取与清洗',
            duration: '2-3小时',
            tasks: [
                '学习 read_csv, read_excel 等函数',
                '处理缺失值（fillna, dropna）',
                '数据类型转换',
                '练习：清洗一个真实数据集'
            ]
        },
        {
            day: 10,
            topic: 'Pandas 数据操作',
            duration: '2-3小时',
            tasks: [
                '学习排序和过滤操作',
                '掌握 apply 函数使用',
                '学习字符串处理方法',
                '练习：数据预处理任务'
            ]
        },
        {
            day: 11,
            topic: 'Pandas 分组与聚合',
            duration: '2-3小时',
            tasks: [
                '掌握 groupby 分组操作',
                '学习聚合函数（sum, mean, count等）',
                '多层索引理解',
                '练习：销售数据分析'
            ]
        },
        {
            day: 12,
            topic: 'Matplotlib 基础绑图',
            duration: '2-3小时',
            tasks: [
                '学习折线图、柱状图、散点图',
                '掌握图表美化技巧',
                '学习子图绑制',
                '练习：可视化数据分析结果'
            ]
        },
        {
            day: 13,
            topic: 'Seaborn 统计图表',
            duration: '2-3小时',
            tasks: [
                '学习 Seaborn 高级图表',
                '掌握热力图、分布图',
                '学习分类数据可视化',
                '练习：EDA 可视化报告'
            ]
        },
        {
            day: 14,
            topic: '实战：Titanic 数据探索',
            duration: '4-5小时',
            tasks: [
                '下载 Titanic 数据集',
                '进行完整的 EDA 分析',
                '数据清洗和特征探索',
                '创建可视化报告'
            ]
        }
    ],
    3: [
        {
            day: 15,
            topic: '机器学习概念入门',
            duration: '2-3小时',
            tasks: [
                '理解监督学习vs非监督学习',
                '学习训练集/验证集/测试集概念',
                '了解过拟合与欠拟合',
                '阅读：Kaggle ML 入门课程'
            ]
        },
        {
            day: 16,
            topic: '线性回归原理',
            duration: '2-3小时',
            tasks: [
                '学习线性回归数学原理',
                '理解损失函数和梯度下降',
                '使用 sklearn 实现线性回归',
                '练习：房价预测简单版'
            ]
        },
        {
            day: 17,
            topic: '回归模型评估',
            duration: '2-3小时',
            tasks: [
                '学习 MSE, RMSE, MAE, R² 指标',
                '掌握模型评估流程',
                '学习正则化（Ridge, Lasso）',
                '练习：模型调优'
            ]
        },
        {
            day: 18,
            topic: '逻辑回归',
            duration: '2-3小时',
            tasks: [
                '学习逻辑回归原理',
                '理解 Sigmoid 函数',
                '学习二分类问题处理',
                '练习：Titanic 生存预测'
            ]
        },
        {
            day: 19,
            topic: '决策树',
            duration: '2-3小时',
            tasks: [
                '学习决策树原理',
                '理解信息增益和基尼系数',
                '掌握树的剪枝方法',
                '练习：可视化决策树'
            ]
        },
        {
            day: 20,
            topic: 'K近邻算法',
            duration: '2-3小时',
            tasks: [
                '学习 KNN 算法原理',
                '理解距离度量方法',
                '掌握 K 值选择技巧',
                '练习：分类任务实战'
            ]
        },
        {
            day: 21,
            topic: '周末实战：第一次比赛提交',
            duration: '4-5小时',
            tasks: [
                '参加 Titanic 比赛',
                '完成完整的 ML Pipeline',
                '提交预测结果',
                '分析 Public Leaderboard'
            ]
        }
    ],
    4: [
        {
            day: 22,
            topic: '支持向量机 SVM',
            duration: '2-3小时',
            tasks: [
                '学习 SVM 原理',
                '理解核函数概念',
                '掌握 SVM 参数调节',
                '练习：高维数据分类'
            ]
        },
        {
            day: 23,
            topic: '分类模型评估',
            duration: '2-3小时',
            tasks: [
                '学习混淆矩阵',
                '掌握准确率、精确率、召回率、F1',
                '绘制 ROC 曲线和 AUC',
                '练习：模型对比分析'
            ]
        },
        {
            day: 24,
            topic: '交叉验证',
            duration: '2-3小时',
            tasks: [
                '学习 K-Fold 交叉验证',
                '理解 Stratified K-Fold',
                '掌握 cross_val_score 使用',
                '练习：稳健的模型评估'
            ]
        },
        {
            day: 25,
            topic: '超参数调优',
            duration: '2-3小时',
            tasks: [
                '学习网格搜索 GridSearchCV',
                '了解随机搜索 RandomizedSearch',
                '掌握参数调优流程',
                '练习：优化 Titanic 模型'
            ]
        },
        {
            day: 26,
            topic: '特征工程基础',
            duration: '2-3小时',
            tasks: [
                '学习缺失值处理策略',
                '掌握 One-Hot 编码',
                '学习 Label 编码',
                '练习：类别特征处理'
            ]
        },
        {
            day: 27,
            topic: '特征工程进阶',
            duration: '2-3小时',
            tasks: [
                '学习特征缩放（标准化/归一化）',
                '掌握特征选择方法',
                '学习特征创建技巧',
                '练习：House Prices 特征工程'
            ]
        },
        {
            day: 28,
            topic: '中期实战：House Prices 比赛',
            duration: '4-5小时',
            tasks: [
                '参加 House Prices 比赛',
                '完整的特征工程流程',
                '多模型对比',
                '提交并优化分数'
            ]
        }
    ],
    5: [
        {
            day: 29,
            topic: '随机森林',
            duration: '2-3小时',
            tasks: [
                '学习 Bagging 集成思想',
                '理解随机森林原理',
                '掌握特征重要性分析',
                '练习：随机森林调参'
            ]
        },
        {
            day: 30,
            topic: 'Gradient Boosting',
            duration: '2-3小时',
            tasks: [
                '学习 Boosting 集成思想',
                '理解 GBDT 原理',
                '学习 sklearn GradientBoosting',
                '练习：Boosting vs Bagging 对比'
            ]
        },
        {
            day: 31,
            topic: 'XGBoost',
            duration: '3-4小时',
            tasks: [
                '安装 XGBoost 库',
                '学习 XGBoost 特性',
                '掌握参数调优技巧',
                '练习：XGBoost 实战'
            ]
        },
        {
            day: 32,
            topic: 'LightGBM',
            duration: '2-3小时',
            tasks: [
                '学习 LightGBM 原理',
                '对比 XGBoost 和 LightGBM',
                '掌握 LightGBM 参数',
                '练习：大数据集处理'
            ]
        },
        {
            day: 33,
            topic: 'CatBoost',
            duration: '2-3小时',
            tasks: [
                '学习 CatBoost 特点',
                '掌握类别特征处理',
                '了解 GPU 训练',
                '练习：三大 Boosting 对比'
            ]
        },
        {
            day: 34,
            topic: '模型融合策略',
            duration: '2-3小时',
            tasks: [
                '学习 Voting 集成',
                '掌握 Stacking 方法',
                '学习 Blending 技巧',
                '练习：融合模型提分'
            ]
        },
        {
            day: 35,
            topic: '比赛策略实战',
            duration: '4-5小时',
            tasks: [
                '建立 Baseline 模型',
                '特征工程迭代',
                '模型融合实战',
                '优化提交策略'
            ]
        }
    ],
    6: [
        {
            day: 36,
            topic: 'EDA 探索性数据分析',
            duration: '3-4小时',
            tasks: [
                '学习系统的 EDA 流程',
                '掌握数据分布分析',
                '学习相关性分析',
                '阅读 Top Kernels EDA'
            ]
        },
        {
            day: 37,
            topic: '高级特征工程',
            duration: '3-4小时',
            tasks: [
                '学习 Target Encoding',
                '掌握特征交叉组合',
                '学习时间特征处理',
                '练习：创造性特征工程'
            ]
        },
        {
            day: 38,
            topic: '不平衡数据处理',
            duration: '2-3小时',
            tasks: [
                '学习 SMOTE 过采样',
                '掌握欠采样方法',
                '学习类别权重调整',
                '练习：欺诈检测案例'
            ]
        },
        {
            day: 39,
            topic: '高级验证策略',
            duration: '2-3小时',
            tasks: [
                '学习时序数据验证',
                '掌握 Group K-Fold',
                '防止数据泄露',
                '练习：稳定验证策略'
            ]
        },
        {
            day: 40,
            topic: '比赛代码组织',
            duration: '2-3小时',
            tasks: [
                '学习模块化代码结构',
                '掌握 Pipeline 使用',
                '学习实验记录方法',
                '练习：重构比赛代码'
            ]
        },
        {
            day: 41,
            topic: '学习 Top Solutions',
            duration: '3-4小时',
            tasks: [
                '阅读历届比赛 Top 方案',
                '学习获奖思路',
                '理解创新方法',
                '记录学习要点'
            ]
        },
        {
            day: 42,
            topic: '实战比赛冲刺',
            duration: '4-5小时',
            tasks: [
                '选择正在进行的比赛',
                '应用所学技巧',
                '多次迭代优化',
                '争取 Top 排名'
            ]
        }
    ],
    7: [
        {
            day: 43,
            topic: '深度学习概念',
            duration: '2-3小时',
            tasks: [
                '学习神经网络基础',
                '理解前向传播',
                '了解激活函数',
                '阅读深度学习资料'
            ]
        },
        {
            day: 44,
            topic: '反向传播与优化',
            duration: '2-3小时',
            tasks: [
                '理解反向传播算法',
                '学习梯度下降变体',
                '了解优化器（Adam, SGD）',
                '练习：手动实现简单网络'
            ]
        },
        {
            day: 45,
            topic: 'PyTorch 入门',
            duration: '3-4小时',
            tasks: [
                '安装 PyTorch',
                '学习 Tensor 操作',
                '掌握 autograd 自动微分',
                '练习：PyTorch 基础'
            ]
        },
        {
            day: 46,
            topic: '构建神经网络',
            duration: '2-3小时',
            tasks: [
                '学习 nn.Module 使用',
                '掌握层的定义',
                '学习训练循环',
                '练习：MLP 分类器'
            ]
        },
        {
            day: 47,
            topic: 'CNN 卷积神经网络',
            duration: '3-4小时',
            tasks: [
                '学习卷积操作原理',
                '理解池化层',
                '掌握 CNN 架构',
                '练习：手写数字识别'
            ]
        },
        {
            day: 48,
            topic: '迁移学习',
            duration: '2-3小时',
            tasks: [
                '学习预训练模型',
                '掌握 Fine-tuning 技巧',
                '了解常用预训练网络',
                '练习：图像分类迁移'
            ]
        },
        {
            day: 49,
            topic: 'Digit Recognizer 比赛',
            duration: '4-5小时',
            tasks: [
                '参加 Digit Recognizer',
                '使用 CNN 模型',
                '数据增强技巧',
                '提交并优化'
            ]
        }
    ],
    8: [
        {
            day: 50,
            topic: 'NLP 基础',
            duration: '2-3小时',
            tasks: [
                '学习文本预处理',
                '掌握分词和词干化',
                '学习词袋模型',
                '练习：文本清洗'
            ]
        },
        {
            day: 51,
            topic: '词嵌入',
            duration: '2-3小时',
            tasks: [
                '学习 Word2Vec 原理',
                '了解 GloVe 词向量',
                '使用预训练词向量',
                '练习：词向量应用'
            ]
        },
        {
            day: 52,
            topic: 'RNN 与 LSTM',
            duration: '3-4小时',
            tasks: [
                '学习 RNN 原理',
                '理解 LSTM 机制',
                '掌握序列建模',
                '练习：情感分析'
            ]
        },
        {
            day: 53,
            topic: 'Transformer 基础',
            duration: '3-4小时',
            tasks: [
                '学习 Attention 机制',
                '理解 Transformer 架构',
                '了解 BERT 原理',
                '阅读相关论文'
            ]
        },
        {
            day: 54,
            topic: 'Hugging Face Transformers',
            duration: '3-4小时',
            tasks: [
                '安装 transformers 库',
                '使用预训练 BERT',
                '学习 Fine-tuning',
                '练习：文本分类'
            ]
        },
        {
            day: 55,
            topic: 'NLP 比赛实战',
            duration: '4-5小时',
            tasks: [
                '参加 NLP 相关比赛',
                '应用 Transformer 模型',
                '文本数据增强',
                '模型优化提交'
            ]
        },
        {
            day: 56,
            topic: '总结与规划',
            duration: '3-4小时',
            tasks: [
                '回顾8周学习内容',
                '整理知识体系',
                '制定持续学习计划',
                '设定 Kaggle 进阶目标'
            ]
        }
    ]
};

// 知识库内容
const knowledgeData = {
    python: {
        title: 'Python 基础',
        content: `
            <h4>为什么学 Python？</h4>
            <p>Python 是数据科学和机器学习领域最流行的编程语言，语法简洁，生态丰富。</p>

            <h4>核心概念</h4>
            <ul>
                <li><strong>变量与数据类型</strong> - int, float, str, bool, list, dict, tuple</li>
                <li><strong>条件语句</strong> - if/elif/else 控制流程</li>
                <li><strong>循环</strong> - for 和 while 循环迭代</li>
                <li><strong>函数</strong> - def 定义可复用代码块</li>
                <li><strong>列表推导式</strong> - 简洁的列表生成方式</li>
            </ul>

            <h4>常用代码示例</h4>
            <div class="code-block">
                <code># 列表推导式
squares = [x**2 for x in range(10)]

# 字典操作
data = {'name': 'kaggle', 'type': 'competition'}
data.get('name', 'default')

# 函数定义
def preprocess(data):
    return data.dropna().reset_index(drop=True)</code>
            </div>

            <div class="tip-box">
                <strong>💡 学习建议：</strong>完成 Kaggle Learn 的 Python 课程，实践中学习效果最好。
            </div>
        `
    },
    pandas: {
        title: 'Pandas 数据处理',
        content: `
            <h4>Pandas 是什么？</h4>
            <p>Pandas 是 Python 最重要的数据处理库，提供 DataFrame 和 Series 数据结构，是数据分析的基础工具。</p>

            <h4>核心操作</h4>
            <ul>
                <li><strong>数据读取</strong> - read_csv, read_excel, read_json</li>
                <li><strong>数据选择</strong> - loc, iloc, 条件筛选</li>
                <li><strong>数据清洗</strong> - dropna, fillna, drop_duplicates</li>
                <li><strong>分组聚合</strong> - groupby, agg, pivot_table</li>
                <li><strong>数据合并</strong> - merge, concat, join</li>
            </ul>

            <h4>常用代码示例</h4>
            <div class="code-block">
                <code># 读取数据
df = pd.read_csv('train.csv')

# 查看数据信息
df.info()
df.describe()
df.head()

# 处理缺失值
df['Age'].fillna(df['Age'].median(), inplace=True)

# 分组统计
df.groupby('Category')['Sales'].agg(['mean', 'sum', 'count'])

# 特征创建
df['Age_Group'] = pd.cut(df['Age'], bins=[0, 18, 35, 60, 100])</code>
            </div>

            <div class="tip-box">
                <strong>💡 高效技巧：</strong>使用 .apply() 和向量化操作替代循环，速度提升10-100倍。
            </div>
        `
    },
    sklearn: {
        title: 'Scikit-learn 机器学习',
        content: `
            <h4>Scikit-learn 介绍</h4>
            <p>Sklearn 是 Python 最流行的机器学习库，提供统一的 API 接口，包含丰富的算法和工具。</p>

            <h4>核心模块</h4>
            <ul>
                <li><strong>预处理</strong> - StandardScaler, LabelEncoder, OneHotEncoder</li>
                <li><strong>模型选择</strong> - train_test_split, cross_val_score, GridSearchCV</li>
                <li><strong>分类算法</strong> - LogisticRegression, RandomForestClassifier, SVC</li>
                <li><strong>回归算法</strong> - LinearRegression, Ridge, RandomForestRegressor</li>
                <li><strong>评估指标</strong> - accuracy_score, f1_score, roc_auc_score</li>
            </ul>

            <h4>标准 ML 流程</h4>
            <div class="code-block">
                <code>from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score

# 划分数据
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# 训练模型
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# 预测评估
predictions = model.predict(X_test)
print(f'Accuracy: {accuracy_score(y_test, predictions)}')</code>
            </div>

            <div class="tip-box">
                <strong>💡 最佳实践：</strong>使用 Pipeline 整合预处理和模型，避免数据泄露。
            </div>
        `
    },
    visualization: {
        title: '数据可视化',
        content: `
            <h4>可视化的重要性</h4>
            <p>数据可视化是 EDA 的核心，帮助发现数据规律、异常值和特征关系。</p>

            <h4>常用图表类型</h4>
            <ul>
                <li><strong>分布图</strong> - 直方图、KDE图、箱线图</li>
                <li><strong>关系图</strong> - 散点图、热力图、配对图</li>
                <li><strong>分类图</strong> - 柱状图、计数图、小提琴图</li>
                <li><strong>时序图</strong> - 折线图、面积图</li>
            </ul>

            <h4>Seaborn 示例代码</h4>
            <div class="code-block">
                <code>import seaborn as sns
import matplotlib.pyplot as plt

# 设置风格
sns.set_style('whitegrid')

# 分布图
sns.histplot(df['Age'], kde=True)

# 相关性热力图
plt.figure(figsize=(10, 8))
sns.heatmap(df.corr(), annot=True, cmap='coolwarm')

# 分类对比
sns.boxplot(x='Category', y='Value', data=df)

# 配对图
sns.pairplot(df, hue='Target')</code>
            </div>

            <div class="tip-box">
                <strong>💡 EDA 技巧：</strong>先看分布，再看相关性，最后看目标变量与特征的关系。
            </div>
        `
    },
    ml: {
        title: '机器学习算法',
        content: `
            <h4>算法分类</h4>
            <p>机器学习算法主要分为监督学习、非监督学习和强化学习三大类。</p>

            <h4>监督学习算法</h4>
            <ul>
                <li><strong>线性模型</strong> - 线性回归、逻辑回归、Ridge、Lasso</li>
                <li><strong>树模型</strong> - 决策树、随机森林、GBDT</li>
                <li><strong>SVM</strong> - 支持向量机，适合高维数据</li>
                <li><strong>KNN</strong> - K近邻，简单但计算量大</li>
                <li><strong>朴素贝叶斯</strong> - 文本分类常用</li>
            </ul>

            <h4>算法选择指南</h4>
            <div class="code-block">
                <code># 分类任务选择建议
小数据集：LogisticRegression, SVM
大数据集：RandomForest, LightGBM, XGBoost
文本数据：NaiveBayes, LogisticRegression

# 回归任务选择建议
线性关系：LinearRegression, Ridge
非线性关系：RandomForest, XGBoost, LightGBM
特征很多：Lasso (自动特征选择)</code>
            </div>

            <h4>评估指标选择</h4>
            <ul>
                <li><strong>分类</strong> - Accuracy, Precision, Recall, F1, AUC</li>
                <li><strong>回归</strong> - MSE, RMSE, MAE, R², MAPE</li>
                <li><strong>排序</strong> - MAP, NDCG</li>
            </ul>

            <div class="tip-box">
                <strong>💡 实战经验：</strong>树模型（XGBoost/LightGBM）是表格数据比赛的首选算法。
            </div>
        `
    },
    feature: {
        title: '特征工程',
        content: `
            <h4>特征工程的重要性</h4>
            <p>"数据和特征决定了机器学习的上限，而模型和算法只是逼近这个上限。"</p>

            <h4>特征工程技术</h4>
            <ul>
                <li><strong>缺失值处理</strong> - 删除、填充（均值/中位数/众数）、标记</li>
                <li><strong>类别编码</strong> - One-Hot, Label, Target Encoding</li>
                <li><strong>数值处理</strong> - 标准化、归一化、Log变换、分箱</li>
                <li><strong>特征创建</strong> - 交叉组合、统计特征、时间特征</li>
                <li><strong>特征选择</strong> - 过滤法、包装法、嵌入法</li>
            </ul>

            <h4>代码示例</h4>
            <div class="code-block">
                <code># 目标编码
from category_encoders import TargetEncoder
encoder = TargetEncoder(cols=['category'])
df['category_encoded'] = encoder.fit_transform(df['category'], df['target'])

# 特征交叉
df['feature_cross'] = df['feature1'].astype(str) + '_' + df['feature2'].astype(str)

# 统计特征
df['user_mean'] = df.groupby('user_id')['value'].transform('mean')
df['user_count'] = df.groupby('user_id')['value'].transform('count')

# 时间特征
df['day_of_week'] = df['date'].dt.dayofweek
df['is_weekend'] = df['day_of_week'].isin([5, 6]).astype(int)</code>
            </div>

            <div class="tip-box">
                <strong>💡 比赛技巧：</strong>多尝试不同的特征组合，特征工程往往比调参更能提升分数。
            </div>
        `
    },
    ensemble: {
        title: '集成学习',
        content: `
            <h4>集成学习原理</h4>
            <p>通过组合多个模型来获得比单一模型更好的预测效果。"三个臭皮匠，顶个诸葛亮"。</p>

            <h4>集成方法</h4>
            <ul>
                <li><strong>Bagging</strong> - 随机森林，并行训练，减少方差</li>
                <li><strong>Boosting</strong> - XGBoost, LightGBM, CatBoost，串行训练，减少偏差</li>
                <li><strong>Stacking</strong> - 用元模型组合基模型预测</li>
                <li><strong>Blending</strong> - 简化版 Stacking</li>
                <li><strong>Voting</strong> - 简单平均或加权平均</li>
            </ul>

            <h4>XGBoost vs LightGBM vs CatBoost</h4>
            <div class="code-block">
                <code># XGBoost - 精度高，速度适中
import xgboost as xgb
model = xgb.XGBClassifier(
    n_estimators=1000,
    learning_rate=0.01,
    max_depth=6,
    early_stopping_rounds=50
)

# LightGBM - 速度快，大数据首选
import lightgbm as lgb
model = lgb.LGBMClassifier(
    n_estimators=1000,
    learning_rate=0.01,
    num_leaves=31
)

# CatBoost - 类别特征处理强
from catboost import CatBoostClassifier
model = CatBoostClassifier(
    iterations=1000,
    learning_rate=0.01,
    cat_features=cat_cols
)</code>
            </div>

            <div class="tip-box">
                <strong>💡 融合技巧：</strong>融合差异性大的模型效果更好，比如 Tree + NN + Linear。
            </div>
        `
    },
    tips: {
        title: 'Kaggle 比赛技巧',
        content: `
            <h4>比赛流程</h4>
            <ul>
                <li><strong>理解问题</strong> - 仔细阅读比赛说明和评估指标</li>
                <li><strong>EDA 分析</strong> - 深入理解数据，发现规律</li>
                <li><strong>建立 Baseline</strong> - 快速提交，建立基准</li>
                <li><strong>特征工程</strong> - 创造有效特征，提升分数</li>
                <li><strong>模型优化</strong> - 调参、集成、融合</li>
                <li><strong>验证策略</strong> - 建立稳定的本地验证</li>
            </ul>

            <h4>提分秘籍</h4>
            <ul>
                <li><strong>阅读 Discussion</strong> - 获取比赛洞察和技巧分享</li>
                <li><strong>Fork Top Notebooks</strong> - 学习高手的代码和思路</li>
                <li><strong>本地验证 vs LB</strong> - 相信本地验证，避免过拟合 LB</li>
                <li><strong>提交管理</strong> - 合理使用提交次数，保留 Final 选择</li>
                <li><strong>组队合作</strong> - 多样化的技能组合更有优势</li>
            </ul>

            <h4>避坑指南</h4>
            <div class="code-block">
                <code># 数据泄露检查
# 1. 确保验证集不参与特征工程
# 2. 时间序列按时间划分
# 3. 检查特征是否包含未来信息

# 稳定验证策略
from sklearn.model_selection import StratifiedKFold
kfold = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)

# 保存提交结果
submission.to_csv(f'sub_v{version}_{score:.4f}.csv', index=False)</code>
            </div>

            <div class="tip-box">
                <strong>💡 金牌经验：</strong>比赛最后一周往往会有 Shake Up，选择稳定性好的模型作为 Final。
            </div>
        `
    }
};

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    loadProgress();
    initNavigation();
    initDailyPlans();
    initKnowledge();
    updateProgressUI();
    checkAchievements();
});

// 加载进度数据
function loadProgress() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        const data = JSON.parse(saved);
        // 恢复里程碑
        Object.keys(data.milestones || {}).forEach(id => {
            const checkbox = document.querySelector(`[data-id="${id}"] input`);
            if (checkbox) {
                checkbox.checked = data.milestones[id];
            }
        });
        return data;
    }
    return { milestones: {}, logs: [], streak: 0, totalHours: 0, lastStudyDate: null };
}

// 保存进度数据
function saveProgress(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// 获取当前进度数据
function getProgressData() {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : { milestones: {}, logs: [], streak: 0, totalHours: 0, lastStudyDate: null };
}

// 导航功能
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const navToggle = document.getElementById('navToggle');
    const navLinksContainer = document.querySelector('.nav-links');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.dataset.section;
            showSection(section);

            // 移动端关闭菜单
            navLinksContainer.classList.remove('active');
        });
    });

    // 移动端菜单切换
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navLinksContainer.classList.toggle('active');
        });
    }
}

// 显示指定section
function showSection(sectionId) {
    // 隐藏所有section
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // 显示目标section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    // 更新导航状态
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.section === sectionId) {
            link.classList.add('active');
        }
    });

    // 滚动到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 初始化每日计划
function initDailyPlans() {
    const weekBtns = document.querySelectorAll('.week-btn');

    weekBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const week = this.dataset.week;

            // 更新按钮状态
            weekBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            // 渲染计划
            renderDailyPlans(week);
        });
    });

    // 默认显示第一周
    renderDailyPlans(1);
}

// 渲染每日计划
function renderDailyPlans(week) {
    const container = document.getElementById('dailyPlans');
    const plans = weeklyPlans[week] || [];

    container.innerHTML = plans.map(plan => `
        <div class="day-card">
            <div class="day-header">
                <span class="day-number">Day ${plan.day}</span>
                <span class="day-duration">${plan.duration}</span>
            </div>
            <h4 class="day-topic">${plan.topic}</h4>
            <ul class="day-tasks">
                ${plan.tasks.map(task => `
                    <li>
                        <i class="fas fa-check-circle"></i>
                        <span>${task}</span>
                    </li>
                `).join('')}
            </ul>
        </div>
    `).join('');
}

// 初始化知识库
function initKnowledge() {
    const categories = document.querySelectorAll('.knowledge-category');

    categories.forEach(cat => {
        cat.addEventListener('click', function() {
            const category = this.dataset.category;

            // 更新分类状态
            categories.forEach(c => c.classList.remove('active'));
            this.classList.add('active');

            // 渲染内容
            renderKnowledge(category);
        });
    });

    // 默认显示Python
    renderKnowledge('python');
}

// 渲染知识内容
function renderKnowledge(category) {
    const container = document.getElementById('knowledgeContent');
    const data = knowledgeData[category];

    if (data) {
        container.innerHTML = `
            <div class="knowledge-section active">
                <h3>${data.title}</h3>
                ${data.content}
            </div>
        `;
    }
}

// 更新里程碑
function updateMilestone(id, checked) {
    const data = getProgressData();
    data.milestones = data.milestones || {};
    data.milestones[id] = checked;
    saveProgress(data);
    updateProgressUI();
    checkAchievements();

    if (checked) {
        showToast('🎉 恭喜完成一个里程碑！');
    }
}

// 更新进度UI
function updateProgressUI() {
    const data = getProgressData();
    const milestones = data.milestones || {};

    // 计算总体进度
    const totalMilestones = 15;
    const completedMilestones = Object.values(milestones).filter(v => v).length;
    const percent = Math.round((completedMilestones / totalMilestones) * 100);

    // 更新总体进度环
    const progressRing = document.getElementById('totalProgress');
    if (progressRing) {
        const circumference = 2 * Math.PI * 45;
        const offset = circumference - (percent / 100) * circumference;
        progressRing.style.strokeDashoffset = offset;
    }

    document.getElementById('totalPercent').textContent = `${percent}%`;
    document.getElementById('completedMilestones').textContent = completedMilestones;
    document.getElementById('totalMilestones').textContent = totalMilestones;

    // 更新各阶段进度
    const phases = [
        { ids: ['m1', 'm2', 'm3', 'm4'], bar: 'phase1Bar', percent: 'phase1Percent' },
        { ids: ['m5', 'm6', 'm7', 'm8'], bar: 'phase2Bar', percent: 'phase2Percent' },
        { ids: ['m9', 'm10', 'm11', 'm12'], bar: 'phase3Bar', percent: 'phase3Percent' },
        { ids: ['m13', 'm14', 'm15'], bar: 'phase4Bar', percent: 'phase4Percent' }
    ];

    phases.forEach(phase => {
        const completed = phase.ids.filter(id => milestones[id]).length;
        const phasePercent = Math.round((completed / phase.ids.length) * 100);

        const bar = document.getElementById(phase.bar);
        const percentEl = document.getElementById(phase.percent);

        if (bar) bar.style.width = `${phasePercent}%`;
        if (percentEl) percentEl.textContent = `${phasePercent}%`;
    });

    // 更新连续学习天数和学习时长
    document.getElementById('streakDays').textContent = data.streak || 0;
    document.getElementById('totalHours').textContent = data.totalHours || 0;

    // 计算本周学习时长
    const weekHours = calculateWeekHours(data.logs || []);
    document.getElementById('weekHours').textContent = weekHours;

    // 渲染学习日志
    renderActivityLog(data.logs || []);
}

// 计算本周学习时长
function calculateWeekHours(logs) {
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    return logs
        .filter(log => new Date(log.date) >= weekAgo)
        .reduce((sum, log) => sum + (log.hours || 0), 0);
}

// 渲染活动日志
function renderActivityLog(logs) {
    const container = document.getElementById('activityLog');

    if (logs.length === 0) {
        container.innerHTML = '<p style="color: var(--text-muted); text-align: center; padding: 2rem;">还没有学习记录，点击"记录学习"开始吧！</p>';
        return;
    }

    // 显示最近10条记录
    const recentLogs = logs.slice(-10).reverse();

    container.innerHTML = recentLogs.map(log => {
        const date = new Date(log.date);
        const day = date.getDate();
        const month = date.toLocaleString('zh-CN', { month: 'short' });

        return `
            <div class="log-item">
                <div class="log-date">
                    <div class="day">${day}</div>
                    <div class="month">${month}</div>
                </div>
                <div class="log-content">
                    <h4>${log.topic}</h4>
                    <p>${log.note || '无备注'}</p>
                </div>
                <div class="log-hours">${log.hours}小时</div>
            </div>
        `;
    }).join('');
}

// 显示学习记录弹窗
function logStudyTime() {
    document.getElementById('studyModal').classList.add('active');
}

// 关闭弹窗
function closeModal() {
    document.getElementById('studyModal').classList.remove('active');
}

// 保存学习记录
function saveStudyLog() {
    const hours = parseFloat(document.getElementById('studyHours').value) || 1;
    const topic = document.getElementById('studyTopic').value;
    const note = document.getElementById('studyNote').value;

    const data = getProgressData();
    data.logs = data.logs || [];

    const today = new Date().toISOString().split('T')[0];

    // 添加新日志
    data.logs.push({
        date: today,
        hours: hours,
        topic: topic,
        note: note
    });

    // 更新总时长
    data.totalHours = (data.totalHours || 0) + hours;

    // 更新连续学习天数
    const lastDate = data.lastStudyDate;
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0];

    if (lastDate === today) {
        // 今天已记录，不更新连续天数
    } else if (lastDate === yesterday) {
        // 昨天有记录，连续天数+1
        data.streak = (data.streak || 0) + 1;
    } else {
        // 中断了，重新计数
        data.streak = 1;
    }

    data.lastStudyDate = today;

    saveProgress(data);
    closeModal();
    updateProgressUI();
    checkAchievements();
    showToast('✅ 学习记录已保存！');

    // 清空表单
    document.getElementById('studyNote').value = '';
}

// 重置进度
function resetProgress() {
    if (confirm('确定要重置所有学习进度吗？此操作不可撤销。')) {
        localStorage.removeItem(STORAGE_KEY);

        // 重置所有checkbox
        document.querySelectorAll('.milestone input').forEach(checkbox => {
            checkbox.checked = false;
        });

        updateProgressUI();
        checkAchievements();
        showToast('进度已重置');
    }
}

// 检查成就
function checkAchievements() {
    const data = getProgressData();
    const milestones = data.milestones || {};

    // 第一步
    const hasAnyMilestone = Object.values(milestones).some(v => v);
    toggleAchievement('ach-first-step', hasAnyMilestone || (data.logs && data.logs.length > 0));

    // Python入门
    const pythonDone = milestones['m1'] && milestones['m2'];
    toggleAchievement('ach-python-master', pythonDone);

    // 数据探索者
    const pandasDone = milestones['m3'] && milestones['m4'];
    toggleAchievement('ach-data-explorer', pandasDone);

    // ML新手
    const mlBasicDone = milestones['m5'] && milestones['m6'] && milestones['m7'] && milestones['m8'];
    toggleAchievement('ach-ml-beginner', mlBasicDone);

    // 一周坚持
    toggleAchievement('ach-week-streak', (data.streak || 0) >= 7);

    // 比赛选手
    const competitorDone = milestones['m11'] && milestones['m12'];
    toggleAchievement('ach-competitor', competitorDone);

    // 深度学习者
    toggleAchievement('ach-deep-learner', milestones['m13']);

    // Kaggle专家
    const allDone = Object.values(milestones).filter(v => v).length >= 15;
    toggleAchievement('ach-kaggle-expert', allDone);
}

// 切换成就状态
function toggleAchievement(id, unlocked) {
    const element = document.getElementById(id);
    if (element) {
        if (unlocked) {
            element.classList.add('unlocked');
        } else {
            element.classList.remove('unlocked');
        }
    }
}

// 显示Toast通知
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');

    toastMessage.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}
