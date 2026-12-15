---
title: 正定矩阵与主元
---

对实对称矩阵，正定等价于不换行消元能够完成且所有主元为正。

## 从行列式到主元

记左上角 $k$ 阶子矩阵的行列式为 $\Delta_k$，并约定 $\Delta_0=1$。消元时，将某行的倍数加到另一行不改变行列式。因此，前 $k-1$ 步完成后有

$$
\Delta_k=d_1\cdots d_k,\qquad d_k=\frac{\Delta_k}{\Delta_{k-1}}.
$$

若所有顺序主子式都为正，从第一个主元开始，每一步的分母都非零，得到的主元也为正。

## 主元和特征值相等吗？

取 $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$。它的两个主元是 $2$ 和 $3/2$，特征值却是 $1$ 和 $3$。两组数的乘积都等于 $\det A=3$。

[阅读五种等价形式的完整证明](https://ai-carl.com/posts/positive-definite-five-equivalences)
