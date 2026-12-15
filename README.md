# Recovering Rare Peaks of Sample Skewness from Graph Moments

[![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25141297-blue.svg)](https://doi.org/10.5281/zenodo.25141297) · First public deposit 2026-12-13 ([10.5281/zenodo.25141298](https://doi.org/10.5281/zenodo.25141298))

Tavis Rudd · December 2026

[Manuscript (PDF)](https://tavisrudd.github.io/skewness-peaks/main.pdf) · [Visual guide](https://tavisrudd.github.io/skewness-peaks/visual_proof/guide.pdf) · [TeX source](main.tex)

A high moment can be known to small relative error even if an entire
peak of the contributing samples has been missed. Let $G$ be the skewness
of a normal sample of size $n$. We prove that under bias by $G^{2m}$,
the probabilities of the two peaks of $\sqrt n\,G^2$ each agree with
an exact graph probability to exponentially small relative error. This
holds in a fixed neighbourhood of the transition in $m/\sqrt n$, even
when one peak is exponentially rare.
We separate the peaks by applying a polynomial approximation to
groups of terms held fixed across moment orders. Evaluating the graph
probabilities by a saddle point gives relative error $O(m^{-1/2})$ on
each side. We also obtain conditional Gaussian weak limits at both peaks.

## Visual companion

How can an accurate estimate miss an entire peak? The [six-plate guide](https://tavisrudd.github.io/skewness-peaks/visual_proof/guide.pdf) follows one graph through the Gaussian calculation and shows how changing the moment order separates the two contributions.

[![Cover. Two pairings illustrate small components and a larger component beside two peaks of moment-weighted skewness.](visual_proof/pages/page-1.png)](https://tavisrudd.github.io/skewness-peaks/visual_proof/guide.pdf)

<p>
<a id="proof-thumbnails" name="proof-thumbnails"></a><a name="user-content-proof-thumbnails"></a>
<a href="https://tavisrudd.github.io/skewness-peaks/visual_proof/guide.pdf#page=2"><img src="visual_proof/pages/page-2.png" width="128" alt="Go to proof plate 1"></a>
<a href="https://tavisrudd.github.io/skewness-peaks/visual_proof/guide.pdf#page=3"><img src="visual_proof/pages/page-3.png" width="128" alt="Go to proof plate 2"></a>
<a href="https://tavisrudd.github.io/skewness-peaks/visual_proof/guide.pdf#page=4"><img src="visual_proof/pages/page-4.png" width="128" alt="Go to proof plate 3"></a>
<a href="https://tavisrudd.github.io/skewness-peaks/visual_proof/guide.pdf#page=5"><img src="visual_proof/pages/page-5.png" width="128" alt="Go to proof plate 4"></a>
<a href="https://tavisrudd.github.io/skewness-peaks/visual_proof/guide.pdf#page=6"><img src="visual_proof/pages/page-6.png" width="128" alt="Go to proof plate 5"></a>
<a href="https://tavisrudd.github.io/skewness-peaks/visual_proof/guide.pdf#page=7"><img src="visual_proof/pages/page-7.png" width="128" alt="Go to proof plate 6"></a>
</p>

<details>
<summary><strong>Show or hide all 6 plates</strong></summary>

<a id="proof-plate-1" name="proof-plate-1"></a><a name="user-content-proof-plate-1"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 1. Losing a millionth of the total can lose all of the rarer contribution.](visual_proof/pages/page-2.png)](https://tavisrudd.github.io/skewness-peaks/visual_proof/guide.pdf#page=2)

<a id="proof-plate-2" name="proof-plate-2"></a><a name="user-content-proof-plate-2"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 2. Balancing the labels on three edges and expanding the Gaussian covariance give the same flow count.](visual_proof/pages/page-3.png)](https://tavisrudd.github.io/skewness-peaks/visual_proof/guide.pdf#page=3)

<a id="proof-plate-3" name="proof-plate-3"></a><a name="user-content-proof-plate-3"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 3. Add a pair of vertices while keeping the four vertices of a larger component fixed.](visual_proof/pages/page-4.png)](https://tavisrudd.github.io/skewness-peaks/visual_proof/guide.pdf#page=4)

<a id="proof-plate-4" name="proof-plate-4"></a><a name="user-content-proof-plate-4"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 4. Two maxima of the component rate give different multipliers for successive moments.](visual_proof/pages/page-5.png)](https://tavisrudd.github.io/skewness-peaks/visual_proof/guide.pdf#page=5)

<a id="proof-plate-5" name="proof-plate-5"></a><a name="user-content-proof-plate-5"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 5. A polynomial flat at both centres separates the two groups of fixed rows.](visual_proof/pages/page-6.png)](https://tavisrudd.github.io/skewness-peaks/visual_proof/guide.pdf#page=6)

<a id="proof-plate-6" name="proof-plate-6"></a><a name="user-content-proof-plate-6"></a>[↑ Thumbnails](#user-content-proof-thumbnails)

[![Plate 6. The factor n shifts comparable masses to earlier orders. The upper conditional Gaussian limit is wider.](visual_proof/pages/page-7.png)](https://tavisrudd.github.io/skewness-peaks/visual_proof/guide.pdf#page=7)

</details>

## The two experiments

* Weight a sample of $n$ independent standard normals by $G^{2m}$,
  using divisor $n$ for both central moments in the skewness $G$.
  Does $\sqrt n\,G^2$ exceed a fixed threshold between the two peaks?
* Pair the slots of $2m$ labelled vertices with three slots each.
  Weight each pairing by its number of nowhere-zero flows modulo $n$.
  Does the largest component occupy more than a small fixed fraction
  of the vertices?

The two yes probabilities agree to exponentially small relative error.
So do the two no probabilities. The comparison concerns separate laws.
It does not identify a sample observation with a graph component.

## Building the paper

With Nix flakes enabled, run `make check` in this directory to rebuild
in a temporary directory and compare the PDF byte for byte. Run
`make update` to regenerate the tracked PDF.

Run `make visual` to rebuild the guide and check the PDF and page images byte for byte. Use `make visual-update` to regenerate them.

## AI assistance

This project was developed with extensive assistance from OpenAI Codex and
Anthropic Claude. Under the author's direction, the systems assisted with
proof exploration, literature research, exact computation, verification,
and manuscript drafting and revision. The author checked the resulting
arguments, computations, code, and cited sources, reviewed and edited all
AI-assisted material, and assumes responsibility for all content.

## Citation

Tavis Rudd, *Recovering Rare Peaks of Sample Skewness from Graph Moments*, December 2026.

## License

Creative Commons Attribution 4.0 International. [License text](LICENSE)
