import { Module } from '@/types/curriculum';

export const module07: Module = {
  id: 'mod-07',
  number: '07',
  title: 'Mathematics, Machine Learning and Deep Learning',
  shortTitle: 'Math, ML & DL',
  description:
    'Mathematical foundations, Python data science stack, classical machine learning algorithms, and deep neural architectures including Transformers.',
  chapters: [
    {
      id: 'm7-c1-math',
      title: 'Mathematics for AI',
      description: 'Linear algebra, multivariable calculus, probability, statistics, and optimization.',
      topics: [
        {
          id: 'm7-linear-algebra',
          title: 'Linear Algebra (Vectors, Matrices & Eigenvalues)',
          description: 'Vector spaces, matrix multiplication, dot products, norms, and eigendecomposition.',
          difficulty: 'Moderate',
          priority: 'AI Specialization',
          prerequisites: [],
          learningObjectives: [
            'Compute dot products, cosine similarity, and matrix transformations',
            'Understand eigenvalues, eigenvectors, and SVD intuition for embeddings',
          ],
          subtopics: [
            { id: 'm7-linear-algebra-1', title: 'Linear algebra, vectors, and matrices' },
            { id: 'm7-linear-algebra-2', title: 'Matrix operations and dot products' },
            { id: 'm7-linear-algebra-3', title: 'Eigenvalues and eigenvectors' },
          ],
          resources: [
            { title: '3Blue1Brown Essence of Linear Algebra', url: 'https://www.3blue1brown.com/topics/linear-algebra', type: 'Video' },
          ],
        },
        {
          id: 'm7-calculus-opt',
          title: 'Calculus, Gradients & Optimization',
          description: 'Derivatives, partial derivatives, gradients, chain rule, and gradient descent.',
          difficulty: 'Moderate',
          priority: 'AI Specialization',
          prerequisites: ['Linear Algebra (Vectors, Matrices & Eigenvalues)'],
          learningObjectives: [
            'Apply the chain rule to compute gradients of composite functions',
            'Understand gradient descent, learning rates, and local vs global minima',
          ],
          subtopics: [
            { id: 'm7-calculus-opt-1', title: 'Calculus and derivatives' },
            { id: 'm7-calculus-opt-2', title: 'Gradients and the chain rule' },
            { id: 'm7-calculus-opt-3', title: 'Gradient descent and optimization basics' },
          ],
          resources: [
            { title: '3Blue1Brown Essence of Calculus', url: 'https://www.3blue1brown.com/topics/calculus', type: 'Video' },
          ],
        },
        {
          id: 'm7-prob-stats',
          title: 'Probability & Statistics',
          description: 'Conditional probability, Bayes theorem, random variables, distributions, and hypothesis testing.',
          difficulty: 'Moderate',
          priority: 'AI Specialization',
          prerequisites: [],
          learningObjectives: [
            'Apply Bayes theorem and conditional probability to inference problems',
            'Interpret mean, variance, standard deviation, and p-values',
          ],
          subtopics: [
            { id: 'm7-prob-stats-1', title: 'Probability, conditional probability, and Bayes theorem' },
            { id: 'm7-prob-stats-2', title: 'Random variables and probability distributions' },
            { id: 'm7-prob-stats-3', title: 'Statistics (mean, variance, standard deviation)' },
            { id: 'm7-prob-stats-4', title: 'Hypothesis testing and confidence intervals' },
          ],
          resources: [
            { title: 'StatQuest Statistics Fundamentals', url: 'https://statquest.org/', type: 'Video' },
          ],
        },
      ],
    },
    {
      id: 'm7-c2-datascience',
      title: 'Data Science Foundations',
      description: 'Vectorized numerical computing, tabular manipulation, EDA, and visualization.',
      topics: [
        {
          id: 'm7-numpy-pandas',
          title: 'NumPy, Pandas, Data Cleaning & EDA',
          description: 'Tensor/array broadcasting in NumPy, DataFrames in Pandas, cleaning, EDA, and visualization.',
          difficulty: 'Easy',
          priority: 'AI Specialization',
          prerequisites: [],
          learningObjectives: [
            'Perform vectorized array operations and broadcasting in NumPy',
            'Clean missing values, aggregate DataFrames, and visualize distributions',
          ],
          subtopics: [
            { id: 'm7-numpy-pandas-1', title: 'NumPy arrays, broadcasting, and vectorization' },
            { id: 'm7-numpy-pandas-2', title: 'Pandas DataFrames, filtering, and groupby' },
            { id: 'm7-numpy-pandas-3', title: 'Data cleaning and handling missing values' },
            { id: 'm7-numpy-pandas-4', title: 'Exploratory data analysis (EDA)' },
            { id: 'm7-numpy-pandas-5', title: 'Data visualization (Matplotlib, Seaborn)' },
          ],
          resources: [
            { title: 'NumPy Documentation', url: 'https://numpy.org/doc/stable/user/quickstart.html', type: 'Docs' },
            { title: 'Pandas Getting Started', url: 'https://pandas.pydata.org/docs/getting_started/index.html', type: 'Docs' },
          ],
        },
      ],
    },
    {
      id: 'm7-c3-ml',
      title: 'Machine Learning',
      description: 'Classical supervised and unsupervised learning, feature engineering, and model evaluation.',
      topics: [
        {
          id: 'm7-ml-supervised',
          title: 'Supervised Learning: Regression, Classification & Trees',
          description: 'Linear/logistic regression, decision trees, random forests, and unsupervised clustering.',
          difficulty: 'Moderate',
          priority: 'AI Specialization',
          prerequisites: ['NumPy, Pandas, Data Cleaning & EDA', 'Calculus, Gradients & Optimization'],
          learningObjectives: [
            'Train regression, classification, and clustering models',
            'Understand decision tree splits, bagging, and random forests',
          ],
          subtopics: [
            { id: 'm7-ml-supervised-1', title: 'Supervised vs unsupervised learning' },
            { id: 'm7-ml-supervised-2', title: 'Regression (Linear, Polynomial)' },
            { id: 'm7-ml-supervised-3', title: 'Classification (Logistic Regression, SVM)' },
            { id: 'm7-ml-supervised-4', title: 'Clustering (K-Means, DBSCAN)' },
            { id: 'm7-ml-supervised-5', title: 'Decision trees and random forests' },
          ],
          resources: [
            { title: 'Scikit-learn User Guide', url: 'https://scikit-learn.org/stable/user_guide.html', type: 'Docs' },
          ],
        },
        {
          id: 'm7-ml-eval',
          title: 'Feature Engineering, Model Evaluation & Scikit-learn',
          description: 'Encoding, scaling, bias-variance tradeoff, regularization, cross-validation, and pipelines.',
          difficulty: 'Moderate',
          priority: 'AI Specialization',
          prerequisites: ['Supervised Learning: Regression, Classification & Trees'],
          learningObjectives: [
            'Diagnose overfitting/underfitting and apply L1/L2 regularization',
            'Evaluate models with precision, recall, F1, ROC-AUC, and RMSE',
          ],
          subtopics: [
            { id: 'm7-ml-eval-1', title: 'Feature engineering and scaling' },
            { id: 'm7-ml-eval-2', title: 'Model evaluation metrics and cross-validation' },
            { id: 'm7-ml-eval-3', title: 'Overfitting, underfitting, and regularization (L1/L2)' },
            { id: 'm7-ml-eval-4', title: 'End-to-end Scikit-learn pipelines' },
          ],
          resources: [
            { title: 'Google Machine Learning Crash Course', url: 'https://developers.google.com/machine-learning/crash-course', type: 'Course' },
          ],
        },
      ],
    },
    {
      id: 'm7-c4-dl',
      title: 'Deep Learning',
      description: 'Neural networks, backpropagation, PyTorch, CNNs, sequence models, attention, and Transformers.',
      topics: [
        {
          id: 'm7-dl-nn',
          title: 'Neural Networks, Backpropagation & Optimizers',
          description: 'Perceptrons, MLPs, activation functions, loss functions, backpropagation, and Adam/SGD.',
          difficulty: 'Hard',
          priority: 'AI Specialization',
          prerequisites: ['Feature Engineering, Model Evaluation & Scikit-learn'],
          learningObjectives: [
            'Implement forward and backward passes through multi-layer perceptrons',
            'Select appropriate activation functions, loss functions, and optimizers',
          ],
          subtopics: [
            { id: 'm7-dl-nn-1', title: 'Neural networks and perceptrons' },
            { id: 'm7-dl-nn-2', title: 'Activation functions (ReLU, GELU, Sigmoid, Softmax)' },
            { id: 'm7-dl-nn-3', title: 'Loss functions (MSE, Cross-Entropy)' },
            { id: 'm7-dl-nn-4', title: 'Backpropagation and gradient flow' },
            { id: 'm7-dl-nn-5', title: 'Optimizers (SGD, Momentum, Adam, AdamW)' },
          ],
          resources: [
            { title: 'Andrej Karpathy Neural Networks: Zero to Hero', url: 'https://karpathy.ai/zero-to-hero.html', type: 'Course' },
          ],
        },
        {
          id: 'm7-dl-pytorch-cnn',
          title: 'PyTorch, CNNs & Sequence Models',
          description: 'PyTorch tensors, autograd, training loops, convolutional nets, and RNN/LSTM sequence models.',
          difficulty: 'Hard',
          priority: 'AI Specialization',
          prerequisites: ['Neural Networks, Backpropagation & Optimizers'],
          learningObjectives: [
            'Build custom nn.Module architectures and training loops in PyTorch',
            'Understand convolutions for vision and RNN/LSTM limitations for sequences',
          ],
          subtopics: [
            { id: 'm7-dl-pytorch-cnn-1', title: 'PyTorch tensors, autograd, and nn.Module' },
            { id: 'm7-dl-pytorch-cnn-2', title: 'CNN fundamentals (convolutions, pooling)' },
            { id: 'm7-dl-pytorch-cnn-3', title: 'Sequence models (RNN, LSTM, GRU)' },
          ],
          resources: [
            { title: 'PyTorch Official Tutorials', url: 'https://pytorch.org/tutorials/', type: 'Docs' },
          ],
        },
        {
          id: 'm7-dl-transformers',
          title: 'Attention Mechanisms & Transformers',
          description: 'Scaled dot-product attention, multi-head self-attention, positional encoding, and Transformer blocks.',
          difficulty: 'Very Hard',
          priority: 'AI Specialization',
          prerequisites: ['PyTorch, CNNs & Sequence Models'],
          learningObjectives: [
            'Implement scaled dot-product and multi-head self-attention',
            'Explain encoder-only, decoder-only, and encoder-decoder Transformers',
          ],
          subtopics: [
            { id: 'm7-dl-transformers-1', title: 'Attention mechanisms (Q, K, V, scaled dot-product)' },
            { id: 'm7-dl-transformers-2', title: 'Multi-head self-attention and positional encodings' },
            { id: 'm7-dl-transformers-3', title: 'Transformer architecture (encoder, decoder, layer norm)' },
          ],
          resources: [
            { title: 'The Illustrated Transformer', url: 'https://jalammar.github.io/illustrated-transformer/', type: 'Guide' },
          ],
        },
      ],
    },
  ],
};
