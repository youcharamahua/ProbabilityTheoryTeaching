"""Independent EACF illustration for 15-6. Requires NumPy, not used by the site."""
import numpy as np


def table(x, limit=6):
    """Eliminate the last AR coefficient successively, then test residual ACF."""
    x = x - x.mean()
    m = 2 * limit + 1
    lags = np.column_stack([np.roll(x, k) for k in range(m + 1)])
    filters = [np.ones(1)]
    for k in range(1, m + 1):
        phi = np.linalg.lstsq(lags[k:, 1:k+1], x[k:], rcond=None)[0]
        filters.append(np.r_[1., -phi])
    small = np.zeros((limit + 1, limit + 1), dtype=bool)
    for q in range(limit + 1):
        updated = [np.ones(1)]
        for p in range(1, len(filters) - 1):
            a, b = filters[p], filters[p + 1]
            scale = b[-1] / a[-1] if abs(a[-1]) > 1e-12 else 0.
            updated.append(b[:-1] - scale * np.r_[0., a[:-1]])
        filters = updated
        for p in range(limit + 1):
            r = lags[p:, :p+1] @ filters[p]
            r -= r.mean()
            acf = r[q+1:] @ r[:-q-1] / (r @ r)
            small[p, q] = abs(acf) <= 2 / np.sqrt(len(r) - q - 1)
    return small


def identify(small):
    """Largest all-small upper triangle. Break ties by p+q, then p."""
    size = len(small)
    candidates = []
    for p, q in zip(*np.where(small)):
        length = 0
        while max(p, q) + length < size and small[p:p+length+1, q+length].all():
            length += 1
        candidates.append((-length, p+q, p, q))
    return min(candidates)[2:] if candidates else None


def trial(rng):
    z = rng.standard_normal(320)
    x = np.zeros_like(z)
    for t in range(2, len(z)):
        x[t] = .3*x[t-1] - .7*x[t-2] + z[t] + .5*z[t-1]
    return identify(table(x[-120:])) == (2, 1)


if __name__ == "__main__":
    rng = np.random.default_rng(2026)
    hits = [sum(trial(rng) for _ in range(100)) for _ in range(5)]
    print(hits, sum(hits)/500)
