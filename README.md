# Hypogravity Analog Calculator

A small tool for converting lower-body positive pressure (LBPP) treadmill
body-weight support settings (e.g. AlterG) into an equivalent simulated
gravity level — and back. Built for planning simulated-hypogravity training
and rehab sessions against planetary/lunar reference points.

**[Live demo](https://duarteconchinhas-fitshell.github.io/hypogravity-analog-calculator/)**

## What it does

- **%BWS → simulated g**: enter body weight and the device's body-weight
  support percentage, get the equivalent gravity fraction, effective
  leg-support weight, and the closest planetary/lunar analog.
- **Target g → required %BWS**: pick Moon, Mars, or a custom gravity
  fraction, get the %BWS setting needed to approximate it.
- **Reference table**: surface gravity and required %BWS for common bodies.

## The physics, briefly

LBPP devices offload a calibrated fraction of body weight through air
pressure in a sealed chamber. That gives a direct, near-1:1 mechanical
relationship between the device's %BWS setting and the fraction of normal
body weight the legs must support during stance (Cutuk et al. 2006). This
tool treats that relationship as `effective_g = 1 − BWS/100` — a first-order
static approximation, not a substitute for direct ground-reaction-force
measurement or the broader hypogravity locomotion literature (e.g.
Grabowski & Kram 2008 on the nonlinear relationship between support and
peak vertical GRF during dynamic gait).

## Usage

Open `index.html` in a browser, or use the live demo. No build step, no
dependencies.

## References

- Cutuk A, Groppo ER, Quigley EJ, et al. (2006). Ambulation in simulated fractional gravity using lower body positive pressure: cardiovascular safety and gait analyses. *J Appl Physiol* 101(3):771-777.
- Grabowski AM, Kram R (2008). Effects of velocity and weight support on ground reaction forces and metabolic power during running. *J Appl Biomech* 24(3):288-297.
- NASA/ESA planetary gravity reference values.

## Roadmap

- [ ] Nonlinear GRF-based model as an alternative to the static approximation, once device-specific calibration data is available
- [ ] Speed-dependent metabolic cost estimate
- [ ] Session log to track cumulative hypogravity exposure time
- [ ] Bed-rest / vertical suspension system unloading mode

## License

MIT — see [LICENSE](LICENSE).
