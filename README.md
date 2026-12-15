# Recovering Rare Peaks of Sample Skewness from Graph Moments

[![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25141297-blue.svg)](https://doi.org/10.5281/zenodo.25141297) · First public deposit 2026-12-13 ([10.5281/zenodo.25141298](https://doi.org/10.5281/zenodo.25141298))

Tavis Rudd · December 2026

[Manuscript (PDF)](https://tavisrudd.github.io/skewness-peaks/main.pdf) · [TeX source](main.tex)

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
