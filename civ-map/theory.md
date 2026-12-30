---
layout: default
title: "문명 상태공간 이론: 정의 노트"
permalink: /civ-map/theory/
---
<style>
  /* 긴 수식과 표가 좁은 화면을 밀어내지 않게 */
  main { min-width: 0; }
  html { scroll-padding-top: 1.2rem; }
  .theory {
    font-family: "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif;
    line-height: 1.8;
    word-break: keep-all;
    overflow-wrap: break-word;
  }
  .theory .doc-title { font-size: 1.8rem; line-height: 1.3; letter-spacing: -0.015em; }
  .theory .doc-meta { margin-top: .5rem; font-size: .9rem; color: var(--muted); }
  .theory h2, .theory h3 { font-variant: normal; letter-spacing: -0.01em; color: var(--ink); font-weight: 700; line-height: 1.4; }
  .theory h2 { font-size: 1.45rem; margin: 3.6rem 0 1rem; padding-top: 1.1rem; border-top: 3px double var(--accent); }
  .theory h3 { font-size: 1.15rem; margin: 2.6rem 0 .9rem; }
  .theory .plain { color: var(--muted); }
  .theory .item { margin-top: 1.5rem; }
  .theory .item > * + *, .theory .pf > * + * { margin-top: .7rem; }
  .theory .item-head { font-weight: 700; }
  .theory .item-head strong { color: var(--accent); margin-right: .35rem; }
  .theory .def, .theory .thm { background: var(--surface); padding: 1rem 1.2rem 1.1rem; border-radius: 6px; font-size: 1rem; line-height: inherit; }
  .theory .thm { border: 1px solid var(--accent); }
  .theory .item-head + * { margin-top: .3rem; }
  .theory .note .item-head strong { color: var(--accent2); }
  .theory .pf { margin-top: .9rem; padding: 0 1.2rem; font-size: .95rem; }
  .theory .item a, .theory .pf a, .theory p a, .theory li a, .theory td a { color: inherit; text-decoration: underline; text-decoration-color: var(--accent); text-underline-offset: 3px; }
  .theory .katex-display { position: relative; padding: .2rem 0; }
  .theory h2 .up { float: right; margin-top: .45rem; font-size: .85rem; font-weight: 400; color: var(--muted); }
  .theory h2 .up:hover { color: var(--accent); }
  .theory table { position: relative; display: block; overflow-x: auto; border-collapse: collapse; font-size: .92rem; line-height: 1.65; margin: 1.2rem 0; }
  .theory th, .theory td { border-bottom: 1px solid var(--line); padding: .55rem .9rem .55rem 0; text-align: left; vertical-align: top; min-width: 7.5rem; }
  .theory #symbols + table td:nth-child(2) { width: 100%; }
  .theory #symbols + table th, .theory #symbols + table td { min-width: 4.8rem; }
  .theory .toc { margin-top: 2rem; padding: 1.1rem 1.3rem; border: 1px solid var(--line); border-radius: 6px; font-size: .95rem; line-height: 1.6; }
  .theory .toc-title { font-weight: 700; }
  .theory .toc ol { list-style: none; padding-left: 0; margin-top: .4rem; }
  .theory .toc ol ol { padding-left: 1.2rem; margin-top: .2rem; }
  .theory .toc li + li { margin-top: .2rem; }
  .theory .toc a { text-decoration: none; }
  .theory .toc a:hover { color: var(--accent); text-decoration: underline; }
</style>
<section class="scrap-body theory" lang="ko" markdown="1">

<h1 class="doc-title">문명 상태공간 이론: 정의 노트</h1>
<p class="doc-meta">2026년 12월 19일 · Seunghwan Ryu · <a href="/civ-map/">기술별 행동 확장 지도로 돌아가기</a></p>

<nav class="toc" id="toc" aria-label="목차">
<p class="toc-title">목차</p>
<ol>
<li><a href="#overview">개요</a></li>
<li><a href="#s1">1. 상태공간</a></li>
<li><a href="#s2">2. 행동: 확률적 전이</a></li>
<li><a href="#s3">3. 비용, 도달 영역, 준거리</a></li>
<li><a href="#s4">4. 기술 이전의 세계: T₀ 와 S₀</a></li>
<li><a href="#s5">5. 기술의 정의</a><ol>
<li><a href="#s5-1">5.1 행동계 사이의 순서</a></li>
<li><a href="#s5-2">5.2 기술 = 매크로 행동의 추가</a></li>
<li><a href="#s5-3">5.3 작동 규모와 조율 기술</a></li>
<li><a href="#s5-4">5.4 시간 깊이, 발명과 기술, 소실</a></li>
<li><a href="#s5-5">5.5 의존 구조: 기술 트리는 안티매트로이드다</a></li>
<li><a href="#s5-6">5.6 거칠게 보기와의 호환성</a></li>
<li><a href="#s5-7">5.7 예시: 기술을 이 정의로 읽기</a></li>
</ol></li>
<li><a href="#s6">6. 약한 순서에서의 단조성</a></li>
<li><a href="#s7">7. “안다”의 정의</a></li>
<li><a href="#s8">8. 역사와 미래로 시험하기</a></li>
<li><a href="#s9">9. 열린 문제</a></li>
<li><a href="#refs">참고한 개념</a></li>
</ol>
</nav>

## 개요 <a class="up" href="#toc">↑ 목차</a> {#overview}

이 노트는 “인간이 도달 가능한 상태들의 공간”을 하나의 수학적 구조로 정리하고, 그 위에서 **기술을 행동계(전이 커널 + 비용)의 변환**으로 정의한다. 핵심 제안은 다음 세 가지다.

1. 기술은 물리 법칙을 바꾸지 않는다. 물리적으로 가능한 전이는 처음부터 고정되어 있고, 기술은 그중 **사람들이 실제로 실행할 수 있는 복합 행동(매크로 행동)** 을 하나 추가한다.
2. 기술의 효과는 도달 가능성의 순서(지배 순서)로 비교한다. 기술 추가는 이 순서에서 단조, 팽창, 멱등인 연산, 즉 닫힘 연산자처럼 작동한다.
3. 선행 조건 구조(기술 트리)는 일반적으로 단순한 나무가 아니라 **안티매트로이드**가 된다. 그 실현 가능한 기술 집합들은 격자를 이루고, 최소원 $$\varnothing$$가 이론의 진짜 원점이다.

표기: 정의는 **정의**, 증명이 짧은 사실은 **명제**, 해석과 주의점은 **주석**, 구체적 사례는 **예**로 적는다. 1–4절은 기본 틀이고, [5절](#s5)부터는 그 위에 새로 제안하는 내용이다. 단순화를 위해 $$S$$는 가산집합(또는 충분히 잘게 이산화된 집합)으로 가정한다. 일반 가측공간으로의 확장은 [9절](#s9)의 열린 문제다.

## 자주 나오는 기호 <a class="up" href="#toc">↑ 목차</a> {#symbols}

| 기호 | 뜻 | 정의 |
| --- | --- | --- |
| $$S,\ \sigma$$ | 모든 상태의 집합, 문명의 현재 상태 | [1.1](#i1-1) |
| $$P_a,\ c_a$$ | 행동 $$a$$의 결과 확률과 비용 | [2.1](#i2-1), [3.2](#i3-2) |
| $$b,\ p$$ | 쓸 수 있는 예산(시간, 에너지), 성공 확률의 문턱 | [3.3](#i3-3) |
| $$\mathfrak{D},\ \mathfrak{D}_0$$ | 사람들이 실행할 수 있는 행동계, 그중 맨몸으로 할 수 있는 것 | [4.2](#i4-2), [4.3](#i4-3) |
| $$\mathfrak{D} \preceq \mathfrak{D}'$$ | $$\mathfrak{D}'$$가 어디든 같거나 적은 예산으로 갈 수 있다 | [5.1](#i5-1) |
| $$\mathfrak{D} \sqsubseteq \mathfrak{D}'$$ | $$\mathfrak{D}'$$가 $$\mathfrak{D}$$의 행동을 모두 흉내 낼 수 있다 | [5.3](#i5-3) |
| $$\tau,\ \Phi_\tau$$ | 기술 하나, 그 기술을 행동계에 더하는 연산 | [5.4](#i5-4), [5.5](#i5-5) |
| $$n(\tau),\ g(\tau)$$ | 필요한 최소 인원, 필요한 세대 수 | [5.11](#i5-11), [5.15](#i5-15) |
| $$\kappa_T(n)$$ | 사람 $$n$$명을 모아 함께 움직이게 하는 비용 | [5.12](#i5-12) |
| $$\ell(i, \rho, \sigma)$$ | 사람 $$i$$가 역할 $$\rho$$를 배우는 데 드는 비용 | [7.2](#i7-2) |

## 1. 상태공간 <a class="up" href="#toc">↑ 목차</a> {#s1}

세상이 놓일 수 있는 모든 상태를 하나의 거대한 지도로 본다. 지금 세상은 그 위의 한 점이고, 역사는 점이 움직인 길이다.
{: .plain}

<div class="item def" id="i1-1" markdown="1">

**정의 1.1** 상태공간
{: .item-head}

$$S$$는 물리적으로 가능한 모든 상태의 집합이다. $$S$$는 기술과 무관하게 고정되어 있다. 지구 문명 전체의 상태는 $$S$$의 한 점 $$\sigma$$이고, 역사는 $$S$$ 안의 경로 $$t \mapsto \sigma (t)$$이다.

</div>

<div class="item def" id="i1-2" markdown="1">

**정의 1.2** 구성 요소
{: .item-head}

$$N$$ 명의 사람이 있을 때 문명 상태를 다음처럼 쓸 수 있다.

$$
\sigma = (x_1, \dots, x_N, e)
$$

여기서 $$x_{i}$$는 개인 $$i$$의 상태(몸, 위치, 기억과 지식 포함), $$e$$는 환경의 상태(지형, 자원, 인공물 포함)다. 사람 수 $$N$$ 자체도 변하므로 엄밀하게는 $$S$$는 $$N$$에 대한 분리합집합이다.

</div>

<div class="item def" id="i1-3" markdown="1">

**정의 1.3** 사영과 절단
{: .item-head}

개인 $$i$$의 상태공간은 사영 $$\pi_{i} : S \to X_{i}, \pi_{i}(\sigma) = x_{i}$$의 상이다. 다른 모든 구성 요소 $$x_{j}\ (j \neq i)$$와 $$e$$를 고정하고 $$x_{i}$$만 움직이는 상태들의 집합은 절단(slice)이다.

</div>

<div class="item def" id="i1-4" markdown="1">

**정의 1.4** 좌표
{: .item-head}

좌표는 선택 사항인 사상 $$\varphi : S \to \mathbb{R}^{n}$$이다. 계산이나 시각화를 위한 “지도 투영”이며, 이론의 정의는 좌표에 의존하지 않는다.

</div>

<div class="item def" id="i1-5" markdown="1">

**정의 1.5** 거칠게 보기
{: .item-head}

$$S$$ 위의 동치관계 $${\sim}$$와 몫사상 $$q : S \to S/{\sim}$$를 거칠게 보기(coarse-graining)라 한다. 예를 들어 “인구, 총에너지 사용량, 도시 수”만 남기고 나머지를 잊는 것이다.

</div>

<div class="item note" id="i1-6" markdown="1">

**주석 1.6** 원점이 없다
{: .item-head}

상태공간에는 자연스러운 원점이 없다. 그래서 현재 상태 $$s^{*}$$를 기준점으로 삼은 점 있는 공간 $$(S, s^{*})$$로 다룬다. 진짜 원점은 상태공간이 아니라 기술 순서의 최소원에 있다([5.5절](#s5-5)).

</div>

## 2. 행동: 확률적 전이 <a class="up" href="#toc">↑ 목차</a> {#s2}

행동은 지금 상태에서 다음 상태로 옮겨 가는 일이다. 결과가 하나로 정해지지 않으므로 확률로 적는다.
{: .plain}

<div class="item def" id="i2-1" markdown="1">

**정의 2.1** 행동
{: .item-head}

행동 $$a$$는 적용 가능 영역 $$D_{a} \subseteq S$$와 마르코프 커널 $$P_{a}$$의 쌍이다.

$$
P_a : D_a \to \Delta(S), \qquad P_a(s)(B) = \Pr[\text{결과} \in B \mid \text{상태 } s \text{에서 } a \text{ 실행}]
$$

$$\Delta (S)$$는 $$S$$ 위의 확률분포 전체다. 결정론적 행동은 $$P_{a}(s)$$가 한 점에 몰린 특수한 경우다.

</div>

<div class="item note" id="i2-2" markdown="1">

**주석 2.2** 위험
{: .item-head}

위험은 비용 축이 아니라 커널의 구조에 들어 있다. 부상, 사망, 실패도 모두 $$S$$의 물리적 상태이므로, “실패 확률”은 원하지 않는 결과 집합 $$B$$에 대한 $$P_{a}(s)(B)$$로 표현된다.

</div>

<div class="item def" id="i2-3" markdown="1">

**정의 2.3** 합성
{: .item-head}

행동을 차례로 실행하는 것은 커널의 합성(채프먼–콜모고로프)이다.

$$
(P_b \circ P_a)(s)(C) = \sum_{t \in S} P_a(s)(\{t\}) \, P_b(t)(C)
$$

</div>

<div class="item def" id="i2-4" markdown="1">

**정의 2.4** 정책
{: .item-head}

정책 $$\pi$$는 지금까지의 이력을 보고 다음 행동을 고르는 규칙이다(확률적 선택 허용). 정책과 시작 상태가 주어지면 $$S$$ 위의 확률적 경로가 정해진다.

</div>

<div class="item note" id="i2-5" markdown="1">

**주석 2.5** 여러 사람의 행동
{: .item-head}

문명 상태 $$\sigma$$ 위에서는 여러 사람이 동시에 행동한다. 이 노트에서는 “$$n$$ 명이 조율된 정책을 실행한다”는 것을 하나의 공동 행동으로 보고, 그 공동 행동의 커널을 직접 준다. 개인 행동들로부터 공동 커널을 조립하는 규칙(동시성)은 아직 정하지 않았다([9절](#s9)).

</div>

## 3. 비용, 도달 영역, 준거리 <a class="up" href="#toc">↑ 목차</a> {#s3}

어디까지 갈 수 있는지는 시간과 에너지를 얼마나 쓰는지에 달려 있다. 그 예산으로 닿을 수 있는 범위를 도달 영역이라 한다.
{: .plain}

<div class="item def" id="i3-1" markdown="1">

**정의 3.1** 비용 공간
{: .item-head}

비용은 물리량 벡터다. 기본은 $$C = \mathbb{R}_{+}^{2}$$, 성분은 (시간, 에너지)이고, 필요하면 물질을 세 번째 축으로 더한다. $$C$$에는 성분별 순서(파레토 순서) $$b \le b' \iff$$ 모든 성분에서 $$b_{k} \le b'_{k}$$를 준다. 이 순서는 부분순서일 뿐 전순서가 아니다.

</div>

<div class="item def" id="i3-2" markdown="1">

**정의 3.2** 행동계
{: .item-head}

행동계는 행동들의 모음과 각 행동의 비용이다.

$$
\mathfrak{D} = \bigl(A,\ (D_a, P_a, c_a)_{a \in A}\bigr), \qquad c_a : D_a \to C
$$

행동을 이어 하면 비용은 더해진다. 경로가 확률적이므로 누적 비용도 확률변수다.

</div>

<div class="item def" id="i3-3" markdown="1">

**정의 3.3** 달성 가능한 예산
{: .item-head}

확률 문턱 $$p \in (0, 1]$$에 대해, $$s$$에서 $$s'$$에 가는 데 충분한 예산들의 집합을 다음처럼 정의한다.

$$
\mathcal{K}^{\mathfrak{D}}_p(s, s') = \bigl\{\, b \in C : \exists \pi,\ \Pr_\pi^{s}\bigl[\, s' \text{에 누적비용 } \le b \text{ 안에 도달} \,\bigr] \ge p \,\bigr\}
$$

</div>

<div class="item def" id="i3-4" markdown="1">

**정의 3.4** 도달 영역
{: .item-head}

예산 $$b$$와 문턱 $$p$$로 $$s$$에서 도달할 수 있는 영역은 $$\mathrm{Reach}_{\mathfrak{D}}(s; b, p) = \{ s' : b \in \mathcal{K}_{p}(s, s') \}$$이다. 비용 순서가 부분순서이므로 도달 영역은 스칼라 반지름이 아니라 예산 벡터 $$b$$로 매개된다.

</div>

<div class="item thm" id="i3-5" markdown="1">

**명제 3.5** 벡터 삼각부등식
{: .item-head}

모든 $$s, t, u$$와 $$p, q$$에 대해 다음이 성립한다.

1. $$0 \in \mathcal{K}_{1}(s, s)$$이다.
2. $$\mathcal{K}_{p}(s, s')$$는 위로 닫혀 있다. 즉 $$b \in \mathcal{K}_{p}$$이고 $$b \le b'$$이면 $$b' \in \mathcal{K}_{p}$$이다.
3. $$\mathcal{K}_{p}(s, t) + \mathcal{K}_{q}(t, u) \subseteq \mathcal{K}_{pq}(s, u)$$ 이다(민코프스키 합).

</div>

<div class="pf" markdown="1">

**증명 요지.** 3은 $$t$$에 예산 $$b_{1}$$ 안에 처음 도달하는 순간 두 번째 정책으로 갈아타면 된다. 성공 확률은 마르코프 성질로 최소 $$pq$$, 비용은 최대 $$b_{1} + b_{2}$$다.

</div>

<div class="item def" id="i3-6" markdown="1">

**정의 3.6** 스칼라 준거리
{: .item-head}

가중치 $$\lambda \in \mathbb{R}_{+}^{2}$$ (예: 시간 1초와 에너지 1J 의 교환비)를 고르면 다음이 정의된다.

$$
d_{\lambda, p}(s, s') = \inf\bigl\{\, \lambda \cdot b : b \in \mathcal{K}_p(s, s') \,\bigr\} \in [0, \infty]
$$

[명제 3.5](#i3-5)에 의해 $$d_{\lambda,pq}(s, u) \le d_{\lambda,p}(s, t) + d_{\lambda,q}(t, u)$$이다. 특히 $$p = 1$$이면 $$d_{\lambda,1}$$은 확장 준거리(값 $$\infty$$ 허용)다.

</div>

<div class="item note" id="i3-7" markdown="1">

**주석 3.7** 비대칭성
{: .item-head}

$$d(s, s') \neq d(s', s)$$일 수 있다. 나무를 태우는 것은 쉽지만 되돌리는 것은 사실상 불가능하고, 사망 상태에서 나가는 거리는 $$\infty$$이다. $$p < 1$$에서는 삼각부등식이 문턱을 $$p \mapsto pq$$로 바꾸므로, 고정된 $$p$$에 대해서는 엄밀한 준거리가 아니다. 대신 로그 확률 $$-\log p$$를 비용의 추가 성분처럼 더해 가는 구조다.

</div>

## 4. 기술 이전의 세계: $$T_{0}$$와 $$S_{0}$$ <a class="up" href="#toc">↑ 목차</a> {#s4}

기술의 효과를 재려면 기술이 없는 출발선이 필요하다. 물려받은 것 없이 혼자, 한평생 안에 할 수 있는 일을 출발선으로 잡는다.
{: .plain}

<div class="item def" id="i4-1" markdown="1">

**정의 4.1** 물리 행동계
{: .item-head}

$$\mathfrak{P}$$는 물리 법칙이 허용하는 모든 기본 행동(근육을 움직이기, 말하기 등 최소 단위)의 행동계다. $$\mathfrak{P}$$는 $$S$$처럼 고정되어 있다.

</div>

<div class="item def" id="i4-2" markdown="1">

**정의 4.2** 실행 가능한 행동계
{: .item-head}

실제 사람들이 쓸 수 있는 행동계 $$\mathfrak{D}$$는 $$\mathfrak{P}$$의 정책들 중 일부를 매크로 행동으로 모은 것이다. $$\mathfrak{P}$$에서 원리적으로 가능한 정책이라도, 그것을 아는 사람이 없거나 혼자 실행할 수 없으면 $$\mathfrak{D}$$에 들어가지 않는다.

</div>

<div class="item def" id="i4-3" markdown="1">

**정의 4.3** 맨몸 행동계 $$\mathfrak{D}_{0}$$, 기술 집합 $$T_{0}$$
{: .item-head}

수명 $$L$$과 문턱 $$\theta \in (0, 1)$$ (“높은 확률”)을 고정한다. $$\mathfrak{D}_{0}$$는 다음 네 조건을 모두 만족하는 정책들로 이루어진다.

1. 한 사람이 다른 사람의 도움 없이 실행한다.
2. 물려받은 도구나 지식을 쓰지 않는다.
3. 한 생애(시간 성분 $$\le L$$) 안에 끝난다.
4. 평균적인 사람이 그 정책을 혼자 생애 안에 발견할 확률이 $$\theta$$ 이상이다.

$$T_{0}$$는 $$\mathfrak{D}_{0}$$가 주는 상태, 즉 “기술이 없는” 기준 수준을 가리키는 이름이다. [5절](#s5)의 기술 격자에서 $$T_{0}$$는 최소원 $$\varnothing$$에 대응한다.

</div>

<div class="item def" id="i4-4" markdown="1">

**정의 4.4** 도달 가능 영역
{: .item-head}

기준점 $$s^{*}$$에서 $$\mathfrak{D}$$로 도달 가능한 영역은 다음과 같다.

$$
S(\mathfrak{D}) = \bigcup_{b \in C,\ p > 0} \mathrm{Reach}_{\mathfrak{D}}(s^*; b, p), \qquad S_0 = S(\mathfrak{D}_0)
$$

</div>

<div class="item note" id="i4-5" markdown="1">

**주석 4.5** 스스로 만든 도구
{: .item-head}

“돌을 깨서 창을 만들고 그 창으로 사냥한다”는 한 사람이 한 생애 안에 혼자 할 수 있는 정책이다. 따라서 자기가 만든 도구는 별도 규정 없이 자동으로 $$S_{0}$$ 안에 들어간다. 도구는 환경 $$e$$의 일부로서 상태에 남기 때문이다.

</div>

<div class="item note" id="i4-6" markdown="1">

**예 4.6**
{: .item-head}

언어는 조건 1(두 사람 이상 필요)과 조건 2(물려받음)를 어기므로 $$T_{0}$$ 밖에 있다. 불 피우기는 조건 4에 달려 있다. 혼자 자란 평균적인 사람이 높은 확률로 발견한다면 $$T_{0}$$ 안, 아니면 기술이다. 이것은 정의가 아니라 경험적 사실의 문제다.

</div>

## 5. 기술의 정의 <a class="up" href="#toc">↑ 목차</a> {#s5}

이 절이 새로 제안하는 부분이다. 기술은 “물리를 바꾸는 것”이 아니라 “실행 가능한 행동계에 매크로 행동을 덧붙이는 것”으로 정의한다. 그 효과는 도달 가능성의 순서로 잰다.

### 5.1 행동계 사이의 순서 {#s5-1}

<div class="item def" id="i5-1" markdown="1">

**정의 5.1** 도달 지배 순서
{: .item-head}

두 행동계에 대해 다음과 같이 정의한다.

$$
\mathfrak{D} \preceq \mathfrak{D}' \iff \forall s, s' \in S,\ \forall p \in (0,1]:\ \mathcal{K}^{\mathfrak{D}}_p(s, s') \subseteq \mathcal{K}^{\mathfrak{D}'}_p(s, s')
$$

즉 $$\mathfrak{D}'$$는 어떤 출발점과 목표에 대해서도 같은 확률을 더 적거나 같은 예산으로 보장한다. $$\preceq$$는 전순서가 아닌 준순서이고, $$\mathfrak{D} \preceq \mathfrak{D}'$$이면 모든 $$b, p$$에서 $$\mathrm{Reach}_{\mathfrak{D}}(s; b, p) \subseteq \mathrm{Reach}_{\mathfrak{D}'}(s; b, p)$$이다.

</div>

<div class="item note" id="i5-2" markdown="1">

**주석 5.2** 세 가지 효과가 한 순서에 들어간다
{: .item-head}

기술이 할 수 있는 세 가지, 즉 전이 추가, 비용 벡터 감소, 실패 확률 감소는 모두 $$\preceq$$에서 위로 올라가는 움직임이다. 전이 추가는 $$\mathcal{K}$$가 빈 집합에서 비지 않은 집합이 되는 것, 비용 감소는 $$\mathcal{K}$$가 아래로 넓어지는 것, 실패 확률 감소는 같은 $$b$$가 더 높은 $$p$$의 $$\mathcal{K}_{p}$$에 들어가는 것이다. 비교를 기준점에서 도달 가능한 상태만이 아니라 $$S$$ 전체에서 하므로, 지금 당장 선행 조건이 없는 기술의 효과도 잴 수 있다.

</div>

<div class="item def" id="i5-3" markdown="1">

**정의 5.3** 국소 모사 순서
{: .item-head}

더 강한 순서 $$\mathfrak{D} \sqsubseteq \mathfrak{D}'$$는 다음을 뜻한다. $$\mathfrak{D}$$의 모든 행동 $$a$$와 $$s \in D_{a}$$에 대해, $$\mathfrak{D}'$$의 어떤 정책이 $$s$$에서 출발해 같은 종료 분포 $$P_{a}(s)$$를 만들고 그 누적 비용이 거의 확실히 $$c_{a}(s)$$ 이하다. $$\sqsubseteq$$이면 $$\preceq$$이다. 역은 일반적으로 성립하지 않는다.

</div>

### 5.2 기술 = 매크로 행동의 추가 {#s5-2}

<div class="item def" id="i5-4" markdown="1">

**정의 5.4** 기술
{: .item-head}

기술 $$\tau$$는 다음 세 요소의 묶음이다.

$$
\tau = \bigl(I_\tau,\ \pi_\tau,\ G_\tau\bigr)
$$

1. $$I_{\tau} \subseteq S$$는 **개시 영역**이다. 기술을 쓰는 데 필요한 사람, 지식, 도구, 재료가 상태 안에 있는 상태들의 집합이다.
2. $$\pi_{\tau}$$는 물리 행동계 $$\mathfrak{P}$$ 위의 **공동 정책**이다. 참여자 집합 $$G_{\tau}$$의 사람들이 조율해 실행하고, 거의 확실히 유한 시간 안에 끝난다.
3. $$\pi_{\tau}$$는 $$I_{\tau}$$ 위의 매크로 행동, 즉 종료 시점 분포 $$P_{\tau} : I_{\tau} \to \Delta (S)$$와 비용 상한 $$c_{\tau} : I_{\tau} \to C$$를 유도한다.

</div>

<div class="item def" id="i5-5" markdown="1">

**정의 5.5** 기술의 작용
{: .item-head}

기술 $$\tau$$는 행동계에 매크로 행동 하나를 덧붙이는 연산자 $$\Phi_{\tau}$$로 작용한다.

$$
\Phi_\tau(\mathfrak{D}) = \mathfrak{D} \oplus \tau = \bigl(A \sqcup \{\tau\},\ \dots,\ (I_\tau, P_\tau, c_\tau)\bigr)
$$

기술 집합 $$T$$에 대해서는 $$\mathfrak{D}_{T} = \mathfrak{D}_{0} \oplus T$$로 쓰고, $$S(T) = S(\mathfrak{D}_{T})$$로 정의한다.

</div>

<div class="item def" id="i5-6" markdown="1">

**정의 5.6** 맨몸 초과
{: .item-head}

$$\mathfrak{D}_{0} \oplus \tau \preceq \mathfrak{D}_{0}$$가 성립하지 않을 때, 즉 $$\tau$$가 맨몸으로는 할 수 없는 무언가를 줄 때 $$\tau$$를 맨몸 초과 매크로 행동이라 한다. $$\mathfrak{D}_{0}$$로 이미 지배되는 매크로 행동은 맨몸으로 할 수 있는 일의 이름일 뿐이다. 맨몸 초과 매크로 행동이 **발명**인지 **기술**인지는 [5.4절](#s5-4)에서 역사 경로를 보고 정한다.

</div>

<div class="item thm" id="i5-7" markdown="1">

**명제 5.7** 작용의 성질
{: .item-head}

$$\Phi_{\tau}$$는 다음을 만족한다.

1. 팽창성: $$\mathfrak{D} \sqsubseteq \Phi_{\tau}(\mathfrak{D})$$.
2. 멱등성: $$\Phi_{\tau}(\Phi_{\tau}(\mathfrak{D}))$$는 $$\Phi_{\tau}(\mathfrak{D})$$와 $$\sqsubseteq$$-동치다. 같은 기술을 두 번 배워도 달라지지 않는다.
3. 단조성: $$\mathfrak{D} \sqsubseteq \mathfrak{D}'$$이면 $$\Phi_{\tau}(\mathfrak{D}) \sqsubseteq \Phi_{\tau}(\mathfrak{D}')$$.
4. 가환성: $$\Phi_{\tau} \circ \Phi_{\upsilon} = \Phi_{\upsilon} \circ \Phi_{\tau} = \mathfrak{D} \oplus \{\tau, \upsilon \}$$.

따라서 $$\sqsubseteq$$에 대해 $$\Phi_{\tau}$$는 닫힘 연산자이고, $$T \subseteq T' \Rightarrow \mathfrak{D}_{T} \sqsubseteq \mathfrak{D}_{T'} \Rightarrow S(T) \subseteq S(T')$$이다. 기술이 늘면 도달 영역이 줄지 않는다는 단조성은 이렇게 따라 나온다.

</div>

<div class="pf" markdown="1">

**증명 요지.** 1, 2, 4는 행동 집합이 커지기만 한다는 데서 바로 나온다. 3은 $$\mathfrak{D} \oplus \tau$$의 정책에서 $$\mathfrak{D}$$ 행동이 나올 때마다 그것을 모사하는 $$\mathfrak{D}'$$ 정책으로 바꿔 끼우면 된다.

</div>

<div class="item note" id="i5-8" markdown="1">

**주석 5.8** 단조성은 강한 순서에서만 증명했다
{: .item-head}

실패 확률 감소는 약한 순서 $$\preceq$$로만 표현된다(국소 모사 $$\sqsubseteq$$는 종료 분포가 같기를 요구한다). 그런데 $$\preceq$$는 목표별 도달 보장만 기억하고 분포 전체는 잊기 때문에, 위의 “바꿔 끼우기” 논증이 통하지 않는다. $$\Phi_{\tau}$$가 $$\preceq$$에 대해서도 단조인지는 열려 있다. [6절](#s6)에서 반례를 들고, 단조성이 성립하는 가치 지배 순서 $$\preceq_{\mathrm{val}}$$로 해결한다.

</div>

<div class="item note" id="i5-9" markdown="1">

**주석 5.9** 순서는 연산자가 아니라 경로에 있다
{: .item-head}

연산자가 가환이므로 “무엇을 먼저 발명했는가”는 $$\Phi$$의 합성 순서에 나타나지 않는다. 순서는 개시 영역 $$I_{\tau}$$를 통해, 즉 역사 경로가 언제 $$I_{\tau}$$에 들어갔는가로 나타난다. 이것이 [5.5절](#s5-5) 의존 구조의 출발점이다.

</div>

<div class="item def" id="i5-10" markdown="1">

**정의 5.10** 순차 합성과 시너지
{: .item-head}

$$\tau$$를 실행한 뒤 $$\upsilon$$를 실행하는 매크로 행동 $$\tau ; \upsilon$$의 커널은 $$P_{\upsilon} \circ P_{\tau}$$, 비용은 $$c_{\tau} + c_{\upsilon}$$다. 이것은 $$\mathfrak{D} \oplus \{\tau, \upsilon \}$$로 이미 지배되므로 새 기술이 아니다. 반면 같은 커널을 내면서 어떤 상태에서 $$c_{\omega} < c_{\tau} + c_{\upsilon}$$인 $$\omega$$는 새 기술이며, 이 차이를 **시너지**라 한다. 예를 들어 공정을 하나로 묶은 조립 라인이 그렇다.

</div>

### 5.3 작동 규모와 조율 기술 {#s5-3}

<div class="item def" id="i5-11" markdown="1">

**정의 5.11** 작동 규모
{: .item-head}

기술 $$\tau$$의 작동 규모 $$n(\tau)$$는 $$(P_{\tau}, c_{\tau})$$를 실현하거나 지배하는 공동 정책에 필요한 최소 참여자 수다.

</div>

<div class="item def" id="i5-12" markdown="1">

**정의 5.12** 집결 비용
{: .item-head}

$$\kappa_{T}(n) \in C$$는 기술 집합 $$T$$ 아래에서 흩어진 $$n$$ 명을 “공동 정책을 실행할 수 있는 상태”(같은 곳에 모이고, 서로 이해하고, 약속을 지킬 수 있는 상태)로 만드는 최소 비용이다. 이때 기술 $$\tau$$를 실제로 쓰는 유효 비용은 다음과 같다.

$$
c^{\mathrm{eff}}_T(\tau) = c_\tau + \kappa_T\bigl(n(\tau)\bigr)
$$

</div>

<div class="item def" id="i5-13" markdown="1">

**정의 5.13** 조율 기술, 조율 가능 규모
{: .item-head}

주된 효과가 $$\kappa$$를 낮추는 것인 기술을 조율 기술이라 한다. 예산 $$b$$로 조율할 수 있는 최대 인원은 $$N_{T}(b) = \max \{ n : \kappa_{T}(n) \le b \}$$다. $$n(\tau) > N_{T}(b)$$인 기술은 예산 $$b$$에서 사실상 쓸 수 없다.

</div>

<div class="item note" id="i5-14" markdown="1">

**예 5.14**
{: .item-head}

언어는 소규모 집단의 $$\kappa$$를 크게 낮춘다. 문자, 법, 화폐는 서로 모르는 사람들 사이의 $$\kappa$$를 낮춰 $$N_{T}$$를 마을 규모에서 국가 규모로 늘린다. “집단 크기 자체가 기술의 성질”이라는 관점은 $$n(\tau)$$로, “협력이 기술”이라는 관점은 $$\kappa$$를 낮추는 조율 기술로 들어간다.

</div>

### 5.4 시간 깊이, 발명과 기술, 소실 {#s5-4}

<div class="item def" id="i5-15" markdown="1">

**정의 5.15** 시간 깊이
{: .item-head}

$$t_{\mathrm{min}}(\tau)$$는 맨몸 기준 상태에서 출발해 $$I_{\tau}$$에 ($$\pi_{\tau}$$를 아는 사람과 함께) 확률 $$\theta$$ 이상으로 도달하는 데 필요한 최소 시간 성분이다. 시간 깊이는 $$g(\tau) = \lceil t_{\mathrm{min}}(\tau) / L \rceil$$이다. $$g(\tau) \ge 2$$이면 어떤 사람도 그 과정 전체를 겪지 못하므로, 세대 간 전수가 반드시 필요하다.

</div>

<div class="item def" id="i5-16" markdown="1">

**정의 5.16** 보유자와 전수
{: .item-head}

맨몸 초과 $$\tau$$에 대해, 상태 $$\sigma$$에서 $$\pi_{\tau}$$ 중 자기 몫을 실행할 줄 아는 사람들과 그것을 재구성하게 해 주는 기록(문서, 견본 등, 환경 $$e$$의 일부)을 모아 **보유자 집합** $$K_{\tau}(\sigma)$$라 한다. 전이 $$\sigma \to \sigma'$$에서 $$K_{\tau}(\sigma)$$에 없던 사람 $$j$$가 기존 보유자에게서 배워 $$K_{\tau}(\sigma')$$에 들어가면, 이 전이를 $$\tau$$의 **전수**라 한다. 혼자 다시 찾아낸 경우는 전수가 아니다.

</div>

<div class="item def" id="i5-17" markdown="1">

**정의 5.17** 발명과 기술
{: .item-head}

역사 경로 $$\sigma (\cdot)$$ 위에서 맨몸 초과 $$\tau$$가 처음 발견된 뒤, 다음 둘 중 하나가 처음 일어나는 시각을 $$t_{\tau}$$라 하자.

1. $$\tau$$가 두 사람 이상의 공동 정책으로 실행된다(공간적 초과).
2. $$\tau$$의 전수가 한 번 일어난다(시간적 초과).

$$t_{\tau}$$ 이전의 $$\tau$$는 **발명**이고, $$t_{\tau}$$부터 $$\tau$$는 **기술**이다. 즉 발명은 전수되거나 여럿이 함께 실행되는 순간 기술이 된다. 한 사람이 찾고 아무에게도 전하지 않은 방법은 끝까지 발명으로 남는다.

</div>

<div class="item def" id="i5-18" markdown="1">

**정의 5.18** 살아 있는 기술과 소실
{: .item-head}

상태 $$\sigma$$의 살아 있는 기술 집합은 다음과 같다.

$$
T(\sigma) = \{\, \tau : \tau \text{ 는 이미 기술이 되었고 } K_\tau(\sigma) \neq \varnothing \,\}
$$

$$K_{\tau}(\sigma (t))$$가 공집합이 되는 시각에 $$\tau$$는 **소실**된다. 소실된 $$\tau$$는 역사적으로는 여전히 기술이었지만 $$T(\sigma)$$에서는 빠진다. 다시 누군가 혼자 찾아내면 새 발명이고, 다시 전수되면 다시 기술이 된다. 이렇게 하면 실제로 쓸 수 있는 행동계는 상태의 함수 $$\mathfrak{D}_{T(\sigma)}$$가 된다.

$$
\text{발견} \to \text{발명} \xrightarrow{\ \text{전수 또는 공동 실행}\ } \text{기술 (살아 있음)} \xrightarrow{\ K_\tau = \varnothing\ } \text{소실} \xrightarrow{\ \text{재발견}\ } \text{발명} \to \cdots
$$

</div>

<div class="item note" id="i5-19" markdown="1">

**예 5.19**
{: .item-head}

비잔티움의 “그리스의 불”과 다마스쿠스 강철은 흔히 제조법이 끊긴 사례로 꼽힌다. 이 정의에서는 장인 집단 안에서 전수되던 동안 $$T(\sigma (t))$$에 들어 있었고, 보유자가 모두 사라진 시점에 소실된 기술이다. 기술이 아니게 된 것이 아니라 살아 있지 않게 된 것이다.

</div>

<div class="item thm" id="i5-20" markdown="1">

**명제 5.20** 기술의 원천
{: .item-head}

다음이 성립한다.

1. 맨몸 초과 $$\tau$$는 다음 중 하나 이상을 만족한다. (a) $$n(\tau) \ge 2$$. (b) $$g(\tau) \ge 2$$이거나 $$I_{\tau}$$가 물려받은 도구나 지식을 요구한다. (c) 평균적인 사람이 $$\pi_{\tau}$$를 혼자 발견할 확률이 $$\theta$$ 미만이다.
2. 기술은 공간적 초과나 시간적 초과 중 하나 이상을 만족한다. (c)만 만족하고 전수되지 않은 것은 발명이다.
3. $$g(\tau) \ge 2$$인 맨몸 초과 $$\tau$$는, 누구든 그것을 쓰게 되는 순간 이미 전수를 거쳤으므로 기술이다.

</div>

<div class="pf" markdown="1">

**증명.** 1은 세 조건이 모두 거짓이면 $$\pi_{\tau}$$가 [정의 4.3](#i4-3)의 네 조건을 만족해 $$\mathfrak{D}_{0}$$에 들어 있으므로 $$\mathfrak{D}_{0} \oplus \tau \preceq \mathfrak{D}_{0}$$ 이기 때문이다. 2는 [정의 5.17](#i5-17) 그대로다. 3은 $$t_{\mathrm{min}}(\tau) > L$$이어서 한 사람이 그 과정 전체를 겪을 수 없기 때문이다. □

</div>

<div class="item note" id="i5-21" markdown="1">

**주석 5.21** 정직한 평가
{: .item-head}

2는 정의에서 바로 나오므로 정리라기보다 약속이다. 실질적인 변화는 “기술인가”가 상태의 성질이 아니라 **역사 경로의 성질**이 되었다는 점이다. 같은 상태 $$\sigma$$에 도달했어도 그 방법이 전수된 적이 있는지에 따라 발명과 기술이 갈린다. 반면 “지금 쓸 수 있는가”는 $$T(\sigma)$$로 상태만 보고 정해진다. 공동 실행(1번)은 보통 노하우 공유를 동반하므로 실제로는 전수와 겹치는 경우가 많다.

</div>

### 5.5 의존 구조: 기술 트리는 안티매트로이드다 {#s5-5}

<div class="item def" id="i5-22" markdown="1">

**정의 5.22** 가능하게 함
{: .item-head}

기술 전체의 모임을 $$\mathcal{T}$$라 하자. 유한 집합 $$T \subseteq \mathcal{T}$$가 $$I_{\tau} \cap S(T) \neq \varnothing$$을 만족하면, $$T$$가 $$\tau$$를 가능하게 한다고 말한다. 기준점은 맨몸 기준 상태로 둔다. $$S(T)$$의 단조성 때문에 $$\tau$$를 가능하게 하는 집합들의 가족은 위로 닫혀 있다.

</div>

<div class="item def" id="i5-23" markdown="1">

**정의 5.23** 실현 가능한 기술 집합
{: .item-head}

$$T$$의 원소를 $$\tau_{1}, \dots, \tau_{k}$$로 줄 세워 각 $$\tau_{i}$$가 $$\{\tau_{1}, \dots, \tau_{i-1}\}$$에 의해 가능해지도록 할 수 있으면 $$T$$를 실현 가능하다고 한다. 그 가족을 $$\mathcal{F}$$라 쓴다.

</div>

<div class="item thm" id="i5-24" markdown="1">

**정리 5.24**
{: .item-head}

$$\mathcal{F}$$는 안티매트로이드다. 즉 다음이 성립한다.

1. $$\varnothing \in \mathcal{F}$$.
2. 접근성: 비어 있지 않은 $$T \in \mathcal{F}$$에는 $$T \setminus \{\tau \} \in \mathcal{F}$$인 $$\tau$$가 있다.
3. 합집합 닫힘: $$T, U \in \mathcal{F}$$이면 $$T \cup U \in \mathcal{F}$$.

따라서 $$(\mathcal{F}, \subseteq)$$는 격자다. 이음은 합집합 $$T \cup U$$, 만남은 $$T \cap U$$ 안에 들어 있는 가장 큰 실현 가능 집합이고, 최소원은 $$\varnothing$$이다.

</div>

<div class="pf" markdown="1">

**증명.** 2는 줄의 마지막 원소를 빼면 된다. 3은 $$T$$의 줄 뒤에 $$U$$의 줄을 동일한 순서로(이미 있는 것은 건너뛰며) 잇는다. $$U$$의 각 원소는 $$U$$ 안의 선행자들로 가능해지고, 그 선행자들은 이미 현재 집합 안에 있으므로 위로 닫힘에 의해 여전히 가능하다. 만남은 유한성과 3에서 나온다. □

</div>

<div class="item note" id="i5-25" markdown="1">

**주석 5.25** 왜 나무가 아닌가
{: .item-head}

각 $$\tau$$를 가능하게 하는 집합 중 최소인 것이 하나뿐이면(“$$A$$와 $$B$$가 모두 필요”만 있는 경우) 선행 조건은 부분순서가 되고, $$\mathcal{F}$$는 그 부분순서의 아래 집합들이다. 이것이 흔히 그리는 기술 트리(DAG)다. 그러나 현실에는 “$$A$$ 또는 $$B$$가 있으면 된다”는 대안 경로가 흔하다. 같은 금속을 다른 제련법으로 얻는 경우가 그 예다. 그때 선행 구조는 부분순서가 아니고, 안티매트로이드가 올바른 일반화다. 기술 집합의 격자는 멱집합 전체가 아니라 $$\mathcal{F}$$다.

</div>

### 5.6 거칠게 보기와의 호환성 {#s5-6}

<div class="item def" id="i5-26" markdown="1">

**정의 5.26** 뭉칠 수 있는 기술
{: .item-head}

몫사상 $$q : S \to S/{\sim}$$에 대해, 모든 거친 집합 $$B$$에서 $$P_{\tau}(s)(q^{-1}(B))$$와 $$c_{\tau}(s)$$가 $$q(s)$$ 에만 의존하면 $$\tau$$는 $$q$$에 대해 뭉칠 수 있다(lumpable)고 한다. 그러면 거친 기술 $$\bar{\tau}$$가 $$S/{\sim}$$ 위에 잘 정의되고, $$q$$와 기술의 적용이 교환한다. 두 값이 총변동 거리 $$\varepsilon$$ 이내로만 같으면 $$\varepsilon$$-뭉칠 수 있다고 한다.

</div>

<div class="item note" id="i5-27" markdown="1">

**주석 5.27**
{: .item-head}

“좋은 거칠게 보기”의 기준은 관심 있는 기술들이 모두 $$\varepsilon$$-뭉칠 수 있게 되는 것이다. 마르코프 연쇄의 뭉침 이론(lumpability)을 그대로 쓸 수 있다.

</div>

### 5.7 예시: 기술을 이 정의로 읽기 {#s5-7}

아래 값은 정의를 어떻게 적용하는지 보여주는 대략적인 예시이며, 검증된 수치가 아니다.

| 기술 | 작동 규모 $$n(\tau)$$ | 시간 깊이 $$g(\tau)$$ | 주된 효과 | [명제 5.20](#i5-20)의 경우 |
| --- | --- | --- | --- | --- |
| 스스로 만든 창 | 1 | 1 | $$T_{0}$$ 안 (기술 아님) | 해당 없음 |
| 불 피우기 | 1 | 1 | 에너지 비용 감소, 새 전이(요리) | $$T_{0}$$ 안이거나, (c)이면 전수 전까지 발명 (미정) |
| 언어 | 2 이상 | 여러 세대 | $$\kappa$$ 감소 (조율 기술) | (a), (b) |
| 농업 | 소집단 | 여러 세대 | 식량의 에너지 비용 감소, 실패 확률 감소 | (a), (b) |
| 화폐 | 매우 큼 | 여러 세대 | 낯선 사람 사이의 $$\kappa$$ 감소 | (a), (b) |

## 6. 약한 순서에서의 단조성 <a class="up" href="#toc">↑ 목차</a> {#s6}

[3절](#s3)의 도달 범위만으로 두 행동계를 비교하면, 같은 기술을 더했을 때 우열이 뒤집힐 수 있다. 끝난 뒤에 무엇을 이어서 할 수 있는지까지 비교하면 문제가 사라진다.
{: .plain}

결론부터 말하면 $$\Phi_{\tau}$$는 도달 지배 순서 $$\preceq$$에 대해 **단조가 아니다**([반례 6.1](#i6-1)). 목표별 도달 보장 대신 “어떤 후속 계획에 대해서도 더 좋은 진행 상황을 만든다”를 비교하는 **가치 지배 순서** $$\preceq_{\mathrm{val}}$$을 쓰면 단조성이 성립한다([정리 6.4](#i6-4)). $$\preceq_{\mathrm{val}}$$은 실패 확률 감소도 담는다. 따라서 $$\preceq_{\mathrm{val}}$$을 이론의 공식 비교 순서로 삼자고 제안한다.

<div class="item thm" id="i6-1" markdown="1">

**반례 6.1**
{: .item-head}

상태 $$s, x, y, z, g$$를 두고 모든 행동의 비용을 (1, 1)로 한다.

- $$\mathfrak{D}$$: $$s$$에서 행동 $$a$$는 확률 1/2로 $$x$$에, 확률 1/2로 $$y$$에 간다.
- $$\mathfrak{D}'$$: $$s$$에서 $$a_{1}$$은 1/2로 $$x$$, 나머지는 막다른 상태 $$z$$로 간다. $$a_{2}$$는 1/2로 $$y$$, 나머지는 $$z$$로 간다.
- $$\tau$$: $$I_{\tau} = \{x, y\}$$에서 확률 1로 $$g$$에 간다.

각 목표별로 보면 $$\mathfrak{D}$$와 $$\mathfrak{D}'$$는 $$x, y$$에 똑같이 확률 1/2로 가고, $$\mathfrak{D}'$$는 $$z$$에도 갈 수 있다. 그래서 $$\mathfrak{D} \preceq \mathfrak{D}'$$이다. 그런데 $$\tau$$를 더하면 $$\mathfrak{D} \oplus \tau$$는 예산 (2, 2)로 $$g$$에 확률 1로 가고, $$\mathfrak{D}' \oplus \tau$$는 최대 1/2이다. 따라서 $$\mathfrak{D} \oplus \tau \preceq \mathfrak{D}' \oplus \tau$$가 아니다. $$\preceq$$는 “$$x$$ 나 $$y$$ 중 하나에는 반드시 간다”는 정보를 잊기 때문이다.

</div>

<div class="item def" id="i6-2" markdown="1">

**정의 6.2** 가치 지배 순서
{: .item-head}

후속 가치 함수는 $$f : S \times C \to [0, 1]$$로, 남은 예산 $$r$$에 대해 단조 증가하고 예산을 넘기면$$(r \not\ge 0)$$ 값이 0인 함수다. 그 모임을 $$\mathcal{M}$$이라 하고, 멈춤 시각 $$\varsigma$$를 고를 수 있는 정책 $$\pi$$에 대해 다음을 정의한다.

$$
W^{\mathfrak{D}}[f](s, b) = \sup_{\pi,\ \varsigma} \ \mathbb{E}^{s}_{\pi}\bigl[\, f\bigl(X_\varsigma,\ b - K_\varsigma\bigr) \,\bigr], \qquad \mathfrak{D} \preceq_{\mathrm{val}} \mathfrak{D}' \iff W^{\mathfrak{D}}[f] \le W^{\mathfrak{D}'}[f] \ \ \forall f \in \mathcal{M}
$$

여기서 $$X_{\varsigma}$$는 멈춘 상태, $$K_{\varsigma}$$는 그때까지의 누적 비용이다. $$f$$는 “내가 끝난 뒤 누군가 이어서 할 일의 가치”를 나타낸다.

</div>

<div class="item thm" id="i6-3" markdown="1">

**명제 6.3**
{: .item-head}

$$\sqsubseteq \Rightarrow \preceq_{\mathrm{val}} \Rightarrow \preceq$$이다.

</div>

<div class="pf" markdown="1">

**증명 요지.** 첫 함의는 모사 정책이 같은 분포를 더 적은 비용으로 만들고 $$f$$가 남은 예산에 대해 단조이기 때문이다. 둘째 함의는 $$f(x, r) = \mathbf{1}[x = s', r \ge 0]$$을 넣으면 된다. □

</div>

<div class="item thm" id="i6-4" markdown="1">

**정리 6.4** 가치 지배 순서에서의 단조성
{: .item-head}

$$\tau$$를 한 번 쓸 때마다 시간 비용이 어떤 $$\delta > 0$$ 이상 든다고 가정한다. 그러면 $$\mathfrak{D} \preceq_{\mathrm{val}} \mathfrak{D}'$$일 때 $$\Phi_{\tau}(\mathfrak{D}) \preceq_{\mathrm{val}} \Phi_{\tau}(\mathfrak{D}')$$이다.

</div>

<div class="pf" markdown="1">

**증명 요지.** $$V_{k}$$를 $$\tau$$를 최대 $$k$$ 번 쓰는 정책들의 값이라 하자. $$V_{0} = W^{\mathfrak{D}}[f]$$이고, 다음이 성립한다.

$$
V_{k+1} = W^{\mathfrak{D}}[g_k], \qquad g_k(x, r) = \max\Bigl( f(x, r),\ \mathbf{1}[x \in I_\tau] \sum_{t} P_\tau(x)(\{t\})\, V_k\bigl(t,\ r - c_\tau(x)\bigr) \Bigr)
$$

$$g_{k}$$는 다시 $$\mathcal{M}$$의 원소다. $$\mathfrak{D}'$$ 쪽도 같은 식으로 $$V'_{k}, g'_{k}$$를 두고 $$k$$에 대한 귀납법을 쓴다. $$V_{k} \le V'_{k}$$이면 $$g_{k} \le g'_{k}$$이므로 다음이 성립한다.

$$
V_{k+1} = W^{\mathfrak{D}}[g_k] \le W^{\mathfrak{D}'}[g_k] \le W^{\mathfrak{D}'}[g'_k] = V'_{k+1}
$$

$$\delta$$ 가정 때문에 예산 $$b$$ 안에서는 $$\tau$$를 유한 번만 쓸 수 있으므로, $$\Phi_{\tau}(\mathfrak{D})$$의 값은 충분히 큰 $$k$$의 $$V_{k}$$와 같다. □

</div>

<div class="item note" id="i6-5" markdown="1">

**주석 6.5** 왜 이 순서가 맞는가
{: .item-head}

기술은 다른 기술이 끝난 자리에서 이어서 실행된다. 그래서 행동계를 비교할 때는 “어디에 갈 수 있나”뿐 아니라 “끝난 뒤 어떤 분포로, 예산을 얼마나 남기고 있나”를 비교해야 한다. $$\preceq_{\mathrm{val}}$$은 이것을 모든 후속 계획 $$f$$에 대해 요구한다. 실패 확률 감소는 $$f$$를 성공 집합의 지시함수로 두면 바로 들어간다.

</div>

<div class="item thm" id="i6-6" markdown="1">

**추측 6.6**
{: .item-head}

$$\preceq_{\mathrm{val}}$$은 “모든 기술 집합 $$T$$에 대해 $$\mathfrak{D} \oplus T \preceq \mathfrak{D}' \oplus T$$”와 동치이다. 즉 $$\preceq$$를 세분하면서 모든 $$\Phi_{\tau}$$를 단조로 만드는 가장 거친 순서다. $$\Rightarrow$$ 방향은 [정리 6.4](#i6-4)와 [명제 6.3](#i6-3)에서 나온다. $$\Leftarrow$$ 방향은 임의의 $$f$$를 기술들로 근사할 수 있어야 하고, 아직 증명하지 못했다.

</div>

<div class="item thm" id="i6-7" markdown="1">

**제안 6.7**
{: .item-head}

[정의 5.1](#i5-1)의 $$\preceq$$ 대신 $$\preceq_{\mathrm{val}}$$을 공식 순서로 쓴다. [정의 5.6](#i5-6)(맨몸 초과)도 $$\preceq_{\mathrm{val}}$$로 읽는다. $$S(T)$$의 단조성과 [5.5절](#s5-5)의 결과는 그대로 유지된다.

</div>

## 7. “안다”의 정의 <a class="up" href="#toc">↑ 목차</a> {#s7}

제안의 요지는 **안다는 것을 비용으로 재는 것**이다. 어떤 사람이 기술의 한 역할을 안다는 것은, 그 역할을 실행할 수 있는 상태까지의 학습 비용이 거의 0이라는 뜻이다. 그러면 지식도 [3절](#s3)의 비용 구조 안에 들어오고, 보유자는 사람의 집합이 아니라 **실행 가능한 연합의 가족**이 된다.

<div class="item def" id="i7-1" markdown="1">

**정의 7.1** 역할
{: .item-head}

공동 정책 $$\pi_{\tau}$$는 역할 $$\rho_{1}, \dots, \rho_{m}$$으로 나뉜다. 각 역할은 한 참여자가 맡는 부분 정책이다.

</div>

<div class="item def" id="i7-2" markdown="1">

**정의 7.2** 학습 비용
{: .item-head}

행위자 $$i$$, 역할 $$\rho$$, 상태 $$\sigma$$에 대해 $$\ell (i, \rho, \sigma) \in C \cup \{\infty \}$$는 $$i$$가 $$\rho$$를 확률 $$\theta$$ 이상으로 실행할 수 있는 상태에 이르는 최소 비용이다. 단, 이 경로에는 확률 $$\theta$$ 미만의 “희귀한 발견” 단계가 없어야 한다. 즉 $$\ell$$은 다시 발명하지 않고 배우는 비용이다.

</div>

<div class="item def" id="i7-3" markdown="1">

**정의 7.3** 앎, 보유 기록
{: .item-head}

작은 문턱 $$\varepsilon \in C$$를 고정한다.

1. $$\ell (i, \rho, \sigma) \le \varepsilon$$이면 $$i$$는 $$\sigma$$에서 $$\rho$$를 **안다**.
2. 환경 $$e$$의 기록 $$r$$에 대해, 다른 사람의 도움 없이 $$r$$만으로 어떤 행위자의 $$\ell$$을 유한하게 만들 수 있으면 $$r$$은 $$\rho$$의 **보유 기록**이다.

</div>

<div class="item def" id="i7-4" markdown="1">

**정의 7.4** 보유 연합, 살아 있음
{: .item-head}

학습 예산 $$\bar{\ell}$$를 고정한다. 행위자 집합 $$G$$와 역할 배정이 있어서 각 역할을 맡은 행위자의 학습 비용이 $$\bar{\ell}$$ 이하이면 $$G$$는 $$\tau$$의 **보유 연합**이다. [정의 5.16](#i5-16)의 보유자 집합을 보유 연합들의 가족 $$\mathcal{K}_{\tau}(\sigma)$$로 바꾼다. $$\tau$$는 $$\mathcal{K}_{\tau}(\sigma) \neq \varnothing$$일 때 살아 있고, 비면 소실된다. 소실은 “어떤 연합이든 어느 역할의 학습 비용이 $$\infty$$ 이다”, 즉 다시 발명하는 수밖에 없다는 뜻이다.

</div>

<div class="item def" id="i7-5" markdown="1">

**정의 7.5** 전수, 다시 쓰기
{: .item-head}

전이 $$\sigma \to \sigma'$$에서 어떤 $$j$$의 $$\ell (j, \rho, \cdot)$$이 $$\varepsilon$$ 초과에서 $$\varepsilon$$이하로 떨어지고, 그 전이에 기존 보유자나 보유 기록이 관여하면 이것이 $$\rho$$의 전수다.

</div>

<div class="item note" id="i7-6" markdown="1">

**예 7.6** 경계 사례들
{: .item-head}

- **암묵지를 가진 장인.** 실행은 하지만 설명은 못 한다. 장인은 안다$$(\ell \approx 0)$$. 다만 제자의 $$\ell$$을 낮추는 데 수년이 걸린다. 전수 비용이 크다는 것이 그대로 표현된다.
- **해독되지 않은 문자 기록.** 그 기록만으로는 $$\ell$$이 $$\infty$$이므로 보유 기록이 아니다. 해독이 되는 순간 보유 기록이 된다.
- **아무도 혼자서는 못 만드는 물건.** 현대 공업 제품은 한 사람이 모든 역할을 아는 경우가 거의 없다. 보유자를 사람의 집합으로 보면 모두 “아무도 모른다”가 되지만, 연합의 가족으로 보면 살아 있다. 연합 정의가 필요한 이유다.

</div>

<div class="item note" id="i7-7" markdown="1">

**주석 7.7**
{: .item-head}

학습 비용 $$\ell$$은 “지식 상태 사이의 준거리”로 읽을 수 있다. 그러면 안다는 것은 실행 가능 상태에 가까이 있다는 것이고, 전수 기술은 그 거리를 줄이는 기술이다. $$\varepsilon$$와 $$\bar{\ell}$$는 새 매개변수이며 결론이 이 값들에 둔감한지는 [9절](#s9)의 열린 문제 4에 포함된다.

</div>

## 8. 역사와 미래로 시험하기 <a class="up" href="#toc">↑ 목차</a> {#s8}

일곱 사례를 넣어 본 결과, 틀의 뼈대(상태, 커널, 비용, 매크로 행동으로서의 기술)는 모두 버틴다. 깨진 것은 “행위자는 사람이다”, “맨몸은 고정되어 있다”, “작동 규모는 수 하나다”라는 암묵적 가정들이고, 아래 [보완 8.1](#i8-1)–8.5로 고칠 수 있다. 역사적 사실은 널리 알려진 수준으로만 썼고, 구체적 수치는 넣지 않았다.

| 사례 | 틀에 들어맞는 점 | 드러난 문제 | 보완 |
| --- | --- | --- | --- |
| 농업 혁명 | 작물화가 여러 세대에 걸쳐 일어났다고 보므로 시간 깊이 $$g \gg 1$$. 인구가 조밀한 정착 상태라는 새 영역을 열었다. | 초기 농경민의 건강 지표가 수렵채집민보다 나빠졌다는 보고가 많다. 인구가 늘고 나면 되돌아갈 수 없다. | 8.5 (현재 상태 기준 도달 영역), 개인 사영에서의 비교를 문명 수준과 분리 |
| 인쇄술 | 기록 복제 비용을 낮춘 매크로 행동으로 그대로 표현된다. | 중요성이 자기 효과보다 다른 모든 기술의 $$\ell$$을 낮추고 소실 확률을 줄인 데 있다. | 8.1 (전수 기술) |
| 인터넷 | $$\kappa$$와 복제 비용을 함께 낮춘 조율 + 전수 기술이다. | 가치가 참여자 수에 따라 커진다(네트워크 효과). 최소 인원 $$n(\tau)$$ 하나로는 이것을 못 담는다. | 8.2 (규모 함수) |
| 소프트웨어 | 보유 기록의 극단적 형태다. 복제 비용이 거의 0이다. | 기록이 스스로 $$\pi$$를 실행한다. 실행자는 사람이라는 가정이 깨진다. | 8.3 (인공 행위자) |
| AI 에이전트 | 역할을 맡는 행위자로 넣으면 보유 연합 정의가 그대로 통한다. | 스스로 발명하고 전수하고 목표를 고른다. 사람 수로 잰 작동 규모가 무너지고, 사람이 고르지 않은 전이를 문명의 도달에 넣을지가 문제다. | 8.3, 8.3a |
| 유전자 편집 | 몸도 상태 $$x_{i}$$의 일부이므로 몸을 바꾸는 전이로 표현된다. | 유전되는 변화는 “평균적인 사람”과 맨몸 자체를 바꿔 $$T_{0}$$가 흘러간다. | 8.4 (기준 몸 고정) |
| 우주 비행 | $$S$$가 물리적으로 가능한 모든 상태이므로 지구 밖 상태도 이미 들어 있다. 빛의 속도에 따른 통신 지연이 $$\kappa$$의 시간 성분에 물리적 하한을 준다. 한 생애를 넘는 항해는 시간적 초과로 들어간다. | 큰 문제 없음. “지구 문명”이라는 이름만 넓혀야 한다. | 필요 없음 |

<div class="item def" id="i8-1" markdown="1">

**보완 8.1** 전수 기술
{: .item-head}

주된 효과가 학습 비용 $$\ell$$ 이나 보유 기록의 복제 비용을 낮추는 것인 기술을 전수 기술이라 한다. 조율 기술이 공간적 초과의 비용 $$\kappa$$를 낮추듯, 전수 기술은 시간적 초과의 비용을 낮춘다. 두 부류는 다른 기술들에 작용하는 메타 기술이다. 예를 들어 한 기술의 독립된 사본이 $$k$$ 개이고 각각 어떤 기간에 확률 $$q$$로 사라진다면, 그 기간에 기술이 소실될 확률은 $$q^{k}$$이다. 인쇄술은 $$k$$를 키워 소실 확률을 지수적으로 낮춘다.

</div>

<div class="item def" id="i8-2" markdown="1">

**보완 8.2** 규모 함수
{: .item-head}

작동 규모를 수 하나 대신 참여자 수 $$m$$의 함수로 본다. 기술 $$\tau$$는 $$m$$ 명이 쓸 때의 커널과 비용 $$(P_{\tau}^{m}, c_{\tau}^{m})$$의 족을 갖는다. 작동 규모 $$n(\tau)$$는 그중 정의되는 가장 작은 $$m$$이다. 네트워크 효과는 $$m$$이 커질수록 $$\preceq_{\mathrm{val}}$$에서 올라가는 성질로 표현된다.

</div>

<div class="item def" id="i8-3" markdown="1">

**보완 8.3** 인공 행위자
{: .item-head}

문명 상태를 $$\sigma = (x_{1}, \dots, x_{N}, y_{1}, \dots, y_{M}, e)$$로 넓힌다. $$y_{k}$$는 스스로 정책을 실행하는 인공 행위자(프로그램을 돌리는 기계, AI 에이전트)의 상태다. 역할은 사람에게도 인공 행위자에게도 배정될 수 있다. 작동 규모는 두 개로 나눠 잰다. $$n(\tau)$$는 전체 행위자 수, $$n_{h}(\tau)$$는 그중 필요한 사람 수다. $$T_{0}$$는 여전히 사람 한 명의 맨몸으로 정의한다. 그래야 기술을 “맨사람을 넘어서는 정도”로 잴 수 있다.

</div>

<div class="item def" id="i8-3a" markdown="1">

**정의 8.3a** 사람 통제 도달 영역
{: .item-head}

문명의 도달 영역에는 인공 행위자가 스스로 고른 전이도 모두 넣는다. 그와 별도로 사람이 통제하는 부분을 다음처럼 떼어 낸다. 매크로 행동은 사람의 행동으로 시작되고, 실행 도중 매 단계에서 사람이 작은 비용으로 멈출 수 있을 때 **사람 통제**라 한다. 사람 통제 행동만 모은 부분 행동계를 $$\mathfrak{D}^{h}$$라 하고, 사람 통제 도달 영역을 다음과 같이 정의한다.

$$
R^{h}(t) = S\bigl(\mathfrak{D}^{h}_{T(\sigma(t))};\ \sigma(t)\bigr) \ \subseteq\ R(t), \qquad \Gamma(t) = R(t) \setminus R^{h}(t)
$$

$$\mathfrak{D}^{h} \sqsubseteq \mathfrak{D}$$이므로 포함 관계는 자동으로 성립한다. $$\Gamma (t)$$는 **통제 격차**, 즉 문명이 도달할 수는 있지만 사람이 통제하지 않는 경로로만 갈 수 있는 상태들이다. 사람 통제 도달은 상태공간의 사영이 아니라 **행동계의 제한**으로 얻는다는 점에 주의한다. $$\Gamma$$가 커지는 방향의 기술과 줄어드는 방향의 기술(감독, 안전 장치)을 구분할 수 있게 된다.

</div>

<div class="item note" id="i8-3b" markdown="1">

**주석 8.3b**
{: .item-head}

“작은 비용으로 멈출 수 있다”의 문턱은 새 매개변수다. 멈추는 비용이 커지면 어느 순간 통제가 사실상 사라지므로, 통제를 예/아니오가 아니라 멈춤 비용으로 등급화하는 버전도 가능하다. [7절](#s7)에서 앎을 학습 비용으로 잰 것과 같은 방식이다.

</div>

<div class="item def" id="i8-4" markdown="1">

**보완 8.4** 기준 몸
{: .item-head}

$$T_{0}$$는 고정된 기준 몸 $$B_{\mathrm{ref}}$$(예: 해부학적 현생 인류의 몸)에 대해 정의한다. 유전자 편집으로 몸이 바뀌어도 기준은 바뀌지 않고, 몸을 바꾼 것 자체가 기술의 효과로 잡힌다.

</div>

<div class="item def" id="i8-5" markdown="1">

**보완 8.5** 현재 상태 기준 도달 영역
{: .item-head}

$$S(T)$$는 맨몸 기준점에서 잰 도달 영역이고 $$T$$에 대해 단조다. 이와 별도로 역사의 현재 점에서 잰 도달 영역 $$R(t) = S(\mathfrak{D}_{T(\sigma (t))}; \sigma (t))$$를 둔다. 기술을 더하는 것은 행동을 더할 뿐이므로 결코 손해가 없지만, 그 기술을 쓴 **경로**는 비가역적인 상태로 옮겨 가서 $$R(t)$$를 좁힐 수 있다. 농업에서 보듯 “기술은 가능성을 넓히는데 역사는 갇힐 수 있다”는 현상이 이 차이다.

</div>

<div class="item note" id="i8-6" markdown="1">

**주석 8.6** 일반성에 대해
{: .item-head}

이 틀은 기술을 물리적 전이 위의 정책으로만 정의하므로, 특정 기술의 내용을 가정하지 않는다. 미래 기술이 틀을 깨려면 물리 행동계 $$\mathfrak{P}$$ 자체(새로운 물리학)를 바꾸거나, “행위자”와 “사람”의 구분을 흐려야 한다. 전자는 우리의 물리 지식이 늘어나는 것이지 물리가 바뀌는 것이 아니므로 $$S$$와 $$\mathfrak{P}$$를 고정한 가정은 유지된다. 후자(업로드된 의식, 사람과 기계의 결합)는 [보완 8.3](#i8-3)과 8.4의 경계를 다시 묻게 만든다.

</div>

## 9. 열린 문제 <a class="up" href="#toc">↑ 목차</a> {#s9}

아래는 아직 풀리지 않았거나 선택이 필요한 부분이다. 앞의 것일수록 이론의 토대에 가깝다.

1. **기술은 외부 매개변수인가, 상태의 일부인가.** 살아 있는 기술 집합 $$T(\sigma)$$([정의 5.18](#i5-18))와 학습 비용 $$\ell$$([7절](#s7))으로 대부분 연결했다. 남은 일은 “$$i$$가 $$\rho$$를 실행할 수 있는 상태”를 $$\sigma$$의 구성 요소로 명시하는 것이다.
2. **소실이 있는 의존 구조.** 안티매트로이드 $$\mathcal{F}$$는 누적만 다룬다. 소실과 재발명을 포함해 $$T(\sigma (t))$$가 $$\mathcal{F}$$ 위에서 오르내리는 동역학 모형이 필요하다. [보완 8.1](#i8-1)의 소실 확률 $$q^{k}$$가 출발점이 될 수 있다.
3. **[추측 6.6](#i6-6)의 증명.** $$\preceq_{\mathrm{val}}$$이 모든 $$\Phi_{\tau}$$를 단조로 만드는 가장 거친 순서인지. 또 [정리 6.4](#i6-4)의 $$\delta > 0$$ 가정을 빼도 되는지.
4. **문턱의 선택.** $$\theta, p, \varepsilon, \bar{\ell}$$, 수명 $$L$$, 기준 몸 $$B_{\mathrm{ref}}$$에 따라 $$T_{0}$$와 발명/기술 경계가 달라진다. 결론이 이 값들에 둔감한지 확인이 필요하다.
5. **인공 행위의 귀속.** 인공 행위자의 전이는 문명의 도달에 넣고 사람 통제 도달을 따로 두기로 했다([정의 8.3a](#i8-3a)). 남은 일은 “멈출 수 있다”의 문턱을 정하는 것과, 통제 격차 $$\Gamma$$의 크기를 재는 방법이다.
6. **동시성.** 개인 행동들의 커널로부터 $$m$$ 명 공동 행동의 커널을 조립하는 규칙. 이것이 없으면 규모 함수와 $$\kappa$$는 정의는 되지만 계산하기 어렵다.
7. **기술의 동일성.** 서로 다른 두 정책이 같은 기술인지 가르는 기준. 매크로 행동이 $$\preceq_{\mathrm{val}}$$-동치인 것을 후보로 두면 서로 다른 제련법도 같은 기술이 될 수 있다. 기술을 얼마나 잘게 나눌지의 문제다.
8. **비용의 스칼라화.** 벡터 비용에서는 $$\kappa, \ell$$도 하나의 값이 아니라 파레토 경계다. 가중치 $$\lambda$$를 고를지, 경계 전체를 다룰지 정해야 한다.
9. **가분성.** $$S$$를 가산집합으로 가정했다. 연속 상태공간에서는 한 점에 도달할 확률이 0이므로, 목표를 집합으로 바꾸고 가측성 조건을 갖춰야 한다. $$\preceq_{\mathrm{val}}$$은 이미 함수 $$f$$로 정의되어 있어 이 일반화에 유리하다.
10. **규범적 중립성.** 이 정의에서는 무기도 도달 영역을 넓히므로 기술이다. “기술”은 가치 판단이 아니라 도달 가능성의 확장이며, 누구에게 이로운지는 개인별 사영 위에서 따로 봐야 한다. 농업 혁명이 그 차이를 보여 주는 사례다.

## 참고한 개념 <a class="up" href="#toc">↑ 목차</a> {#refs}

- 매크로 행동으로서의 기술은 강화학습의 옵션(option) 틀과 같은 구조다. R. S. Sutton, D. Precup, S. Singh, “Between MDPs and semi-MDPs: $$A$$ framework for temporal abstraction in reinforcement learning”, *Artificial Intelligence* 112 (1999), 181–211.
- 안티매트로이드는 “전제 조건이 단조적인 순서화”를 다루는 조합론의 표준 구조다. B. Korte, L. Lovász, R. Schrader, *Greedoids*, Springer, 1991.
- 뭉침 가능성(lumpability)은 다음 책의 개념이다. J. G. Kemeny, J. L. Snell, *Finite Markov Chains*, Van Nostrand, 1960.

</section>
