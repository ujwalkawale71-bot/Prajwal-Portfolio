export const THESIS_HEADER = {
  badge: 'M.Sc. Mathematics Research Showcase',
  title:
    'Transverse Surface Wave in Non-Uniform Thermally Insulated Stratified Structure: A Theoretical Study',
  subtitle:
    'Analytical investigation of two-dimensional SH-wave propagation across a thermoelastic stratum and inhomogeneous elastic substrate with a parabolic interface.',
};

export const THESIS_OVERVIEW =
  'This research investigates transverse surface wave (SH-wave) propagation in a layered thermoelastic stratum of finite thickness H resting on an inhomogeneous elastic substrate with a parabolic-shaped non-uniform interface. The formulation incorporates stress-free and thermally insulated boundary conditions alongside thermoelastic interaction and exponential substrate inhomogeneity.';

export const THESIS_PROBLEM_STATEMENT =
  'Classical Love wave theories assume homogeneous, isotropic media with flat planar interfaces. Real geological formations contain spatial inhomogeneity, thermoelastic coupling, and non-uniform boundaries. This work models 2D SH-wave propagation in an isotropic thermoelastic stratum (thickness H) over an exponentially inhomogeneous substrate containing a point source at depth d and separated by a parabolic interface x₃ = εg(x₁), with the goal of deriving closed-form field expressions and the wave dispersion equation.';

export const THESIS_OBJECTIVES = [
  'Model 2D SH-wave propagation in a thermoelastic stratum over an inhomogeneous elastic substrate with a parabolic non-uniform interface.',
  'Incorporate stress-free mechanical and thermally insulated boundary conditions at x₃ = −H and continuity conditions across x₃ = εg(x₁).',
  'Solve the coupled boundary value problem analytically using Fourier transforms, perturbation expansion (ε ≪ 1), and asymptotic approximations.',
  'Derive closed-form expressions for displacement, temperature distribution, and the dispersion equation, and validate against the classical Love wave equation (ε = 0).',
];

export const THESIS_APPROACH_STEPS = [
  {
    step: '01',
    title: '2D Kinematic Reduction',
    summary: 'Restrict motion to horizontal shear v(x₁, x₃, t) and temperature T₂(x₁, x₃, t), yielding ∇·u = 0.',
  },
  {
    step: '02',
    title: 'Fourier Transform',
    summary: 'Apply time-harmonic e^(iωt) and Fourier transform in x₁ to convert governing PDEs into depth ODEs.',
  },
  {
    step: '03',
    title: 'Perturbation Expansion',
    summary: 'Expand coefficients Cⱼ ≅ Cⱼ⁰ + Cⱼ¹ε (ε ≪ 1) to form and solve a 10-equation linear system.',
  },
  {
    step: '04',
    title: 'Pole & Limit Validation',
    summary: 'Evaluate integrand poles for the dispersion relation and verify exact Love wave recovery at ε = 0.',
  },
];

export const THESIS_PROBLEMS_AND_SOLUTIONS = [
  {
    title: 'Problem 1: Governing Equations in Stratum & Inhomogeneous Substrate',
    problem:
      'Reduce the 3D thermoelastic equations of motion and exponential substrate elasticity equations (μ₂ = μ₀e^(qx₃), ρ₂ = ρ₀e^(qx₃)) for horizontal SH-wave propagation along x₁.',
    keyStepLatex: String.raw`\rho_1 \frac{\partial^2 v}{\partial t^2} = \mu_1 \left(\frac{\partial^2 v}{\partial x_1^2} + \frac{\partial^2 v}{\partial x_3^2}\right), \qquad K\left(\frac{\partial^2 T_2}{\partial x_1^2} + \frac{\partial^2 T_2}{\partial x_3^2}\right) - C_v \frac{\partial T_2}{\partial t} = 0`,
    solutionLatex: String.raw`\left(\frac{\partial^2}{\partial x_1^2} + \frac{\partial^2}{\partial x_3^2}\right) v' + q\,\frac{\partial v'}{\partial x_3} = \frac{1}{\beta_2^2}\frac{\partial^2 v'}{\partial t^2}, \qquad \beta_2^2 = \frac{\mu_2}{\rho_2}, \;\; q = \frac{\mu'_2}{\mu_2}`,
    meaning:
      'Decouples SH-wave displacement from dilatational strain (∇·u = 0) in the stratum while capturing depth-dependent rigidity and density variations via the inhomogeneity parameter q in the substrate.',
  },
  {
    title: 'Problem 2: Boundary & Parabolic Interface Conditions',
    problem:
      'Formulate stress-free and thermally insulated conditions at the upper surface x₃ = −H alongside displacement, shear-stress, and thermal continuity across the parabolic interface x₃ = εg(x₁).',
    keyStepLatex: String.raw`x_3 = \varepsilon g(x_1), \quad \varepsilon = \frac{H'}{2s} \ll 1, \qquad g(x_1) = \begin{cases} 0, & |x_1| \ge s, \\[4pt] \dfrac{2}{s}(s^2 - x_1^2), & |x_1| < s \end{cases}`,
    solutionLatex: String.raw`\frac{\partial v}{\partial x_3} = 0,\;\; T_2 = 0 \;\;\text{at } x_3 = -H; \qquad v = v',\;\; \mu_1\!\left(\frac{\partial v}{\partial x_3} - \varepsilon g'(x_1)\frac{\partial v}{\partial x_1}\right) = \mu_2\!\left(\frac{\partial v'}{\partial x_3} - \varepsilon g'(x_1)\frac{\partial v'}{\partial x_1}\right),\;\; T_2 = 0 \;\;\text{at } x_3 = \varepsilon g(x_1)`,
    meaning:
      'Accounts for zero traction and thermal insulation at the boundaries while accurately projecting interface stress continuity onto the curved parabolic geometry.',
  },
  {
    title: 'Problem 3: Analytical Displacement & Temperature Fields',
    problem:
      'Solve the transformed ODEs subject to the 10-equation O(1)/O(ε) perturbation boundary system with a substrate point source at depth d and simplify the interface coupling integral.',
    keyStepLatex: String.raw`v^0(\eta, x_3) = \int_{-\infty}^{\infty} v^0(x_1, x_3)e^{i\eta x_1}\,dx_1, \qquad C_j \cong C_j^0 + C_j^1\varepsilon \quad (j = 1,\dots,5)`,
    solutionLatex: String.raw`v^0 = \frac{\mu_0}{\pi}\int_{-\infty}^{\infty} \frac{e^{-\zeta_3 d}}{E\left(1 - \dfrac{s^2\varepsilon^2}{H'}f(k)e^{\zeta_3 d}\right)} \big[\sin(\zeta_1 x_3) - \cot(\zeta_1 H)\cos(\zeta_1 x_3)\big] e^{-ik x_1}\,dk`,
    meaning:
      'Yields explicit closed-form integral representations for the displacement v⁰ and temperature T₂⁰ inside the stratum with E = μ₁ − ημ₀ cot(ζ₁H).',
  },
  {
    title: 'Problem 4: Dispersion Equation & Classical Validation',
    problem:
      'Extract the SH-wave dispersion relation from the poles of the displacement integrand and verify consistency when interface non-uniformity vanishes (H′ = 0, ε = 0).',
    keyStepLatex: String.raw`E\left(1 - \frac{s^2 \varepsilon^2}{H'} f(k) e^{\zeta_3 d}\right) = 0, \qquad P_1 = \sqrt{\frac{c^2}{c_1^2} - 1}, \quad P_3 = \frac{1}{2}\!\left[Q + \sqrt{Q^2 + 4\!\left(1 - \frac{c^2}{\beta_2^2}\right)}\right]`,
    solutionLatex: String.raw`\tan(P_1 k H) = \frac{\mu_0 P_3}{\mu_1 P_1 - \dfrac{s^2 \varepsilon^2}{H'}\,k\,P_1 P_3\, e^{P_3 k d}} \quad \xrightarrow{\;\varepsilon = 0\;} \quad \tan\!\left(kH\sqrt{\frac{c^2}{c_1^2} - 1}\right) = \frac{\mu_2 \sqrt{1 - \dfrac{c^2}{c_2^2}}}{\mu_1 \sqrt{\dfrac{c^2}{c_1^2} - 1}}`,
    meaning:
      'Shows how phase velocity c varies with wavenumber k, layer thickness H, inhomogeneity, source depth d, and irregularity parameters, reducing identically to the classical Love wave equation at ε = 0.',
  },
];

export const THESIS_KEY_EQUATIONS = [
  {
    title: 'Parabolic Interface Profile',
    latex: String.raw`x_3 = \varepsilon g(x_1), \quad \varepsilon = \frac{H'}{2s} \ll 1, \qquad g(x_1) = \begin{cases} 0, & |x_1| \ge s, \\[4pt] \dfrac{2}{s}(s^2 - x_1^2), & |x_1| < s \end{cases}`,
  },
  {
    title: 'Thermoelastic Stratum Wave & Heat Equations',
    latex: String.raw`\rho_1 \frac{\partial^2 v}{\partial t^2} = \mu_1 \left(\frac{\partial^2 v}{\partial x_1^2} + \frac{\partial^2 v}{\partial x_3^2}\right), \qquad K\left(\frac{\partial^2 T_2}{\partial x_1^2} + \frac{\partial^2 T_2}{\partial x_3^2}\right) - C_v \frac{\partial T_2}{\partial t} = 0, \quad C_v = \alpha T_0`,
  },
  {
    title: 'Inhomogeneous Elastic Substrate Equation',
    latex: String.raw`\left(\frac{\partial^2}{\partial x_1^2} + \frac{\partial^2}{\partial x_3^2}\right) v' + q\,\frac{\partial v'}{\partial x_3} = \frac{1}{\beta_2^2}\frac{\partial^2 v'}{\partial t^2}, \qquad \mu_2 = \mu_0 e^{q x_3},\;\; \rho_2 = \rho_0 e^{q x_3}`,
  },
  {
    title: 'Temperature Distribution Solution',
    latex: String.raw`T_2^0(x_1, x_3) = \frac{1}{2\pi}\int_{-\infty}^{\infty} \frac{T_0}{\sin(\zeta_2 H)}\Big[\sin\big(\zeta_2(x_3 + H)\big) - \sin(\zeta_2 x_3)\Big] e^{-i\eta x_1}\,d\eta`,
  },
  {
    title: 'Closed-Form SH-Wave Dispersion Relation',
    latex: String.raw`\tan(P_1 k H) = \frac{\mu_0 P_3}{\mu_1 P_1 - \dfrac{s^2 \varepsilon^2}{H'}\,k\,P_1 P_3\, e^{P_3 k d}}`,
  },
  {
    title: 'Classical Love Wave Reduction (H′ = 0, ε = 0)',
    latex: String.raw`\tan\!\left(kH\sqrt{\frac{c^2}{c_1^2} - 1}\right) = \frac{\mu_2 \sqrt{1 - \dfrac{c^2}{c_2^2}}}{\mu_1 \sqrt{\dfrac{c^2}{c_1^2} - 1}}`,
  },
];

export const THESIS_NOMENCLATURE = [
  { symbol: 'H', meaning: 'Thickness of the thermoelastic stratum' },
  { symbol: "H'", meaning: 'Depth of the parabolic irregularity' },
  { symbol: 's', meaning: 'Width parameter of the parabolic irregularity (|x₁| < s)' },
  { symbol: 'd', meaning: 'Depth of the source along the x₃-axis' },
  { symbol: 'ε', meaning: 'Irregularity parameter (ε = H′ / 2s ≪ 1)' },
  { symbol: 'K, α', meaning: 'Thermal conductivity and thermal capacity' },
  { symbol: 'β', meaning: 'Thermoelastic parameter (3λ₁ + 2μ₁)' },
  { symbol: 'q, Q', meaning: 'Inhomogeneity parameter (q = μ′₂ / μ₂)' },
  { symbol: 'c, ω, k', meaning: 'Phase velocity, angular frequency, and wavenumber' },
  { symbol: 'u, v, w', meaning: 'Displacement components in the thermoelastic stratum' },
  { symbol: "u', v', w'", meaning: 'Displacement components in the inhomogeneous substrate' },
  { symbol: 'T₁, T₂, T₃', meaning: 'Temperature components' },
];

export const THESIS_COMPARISON_TABLE = [
  {
    feature: 'Interface Geometry',
    proposed: 'Parabolic non-uniform interface x₃ = εg(x₁), ε = H′/(2s) ≪ 1',
    classical: 'Flat planar interface (H′ = 0, ε = 0)',
  },
  {
    feature: 'Upper Stratum & Thermal State',
    proposed: 'Thermoelastic stratum with stress-free and thermally insulated boundaries (T₂ = 0)',
    classical: 'Uniform isotropic elastic stratum with stress-free upper surface',
  },
  {
    feature: 'Substrate Properties',
    proposed: 'Exponentially inhomogeneous substrate (μ₂ = μ₀e^(qx₃), ρ₂ = ρ₀e^(qx₃)), source at depth d',
    classical: 'Homogeneous isotropic elastic substrate (μ₀ = μ₂, β = c₂)',
  },
  {
    feature: 'Dispersion Relation',
    proposed: 'tan(P₁kH) = μ₀P₃ / [μ₁P₁ − (s²ε²/H′) k P₁P₃ e^(P₃kd)]',
    classical: 'tan(kH√(c²/c₁² − 1)) = μ₂√(1 − c²/c₂²) / [μ₁√(c²/c₁² − 1)]',
  },
];

export const THESIS_FINDINGS = [
  'Derived a closed-form SH-wave dispersion equation incorporating thermoelasticity, substrate inhomogeneity, stress-free and thermally insulated boundary conditions, and parabolic interface non-uniformity.',
  'Established explicit analytical integral expressions for horizontal displacement v⁰ and temperature distribution T₂⁰ across the stratified structure.',
  'Showed that phase velocity c depends explicitly on wavenumber k, stratum thickness H, material rigidities, inhomogeneity parameter Q, source depth d, and irregularity geometry.',
  'Validated the analytical model by confirming that setting H′ = 0 (ε = 0) reduces the dispersion equation directly to the classical Love wave equation.',
];

export const THESIS_CONCLUSION =
  'This dissertation models transverse surface wave (SH-wave) propagation in a layered thermoelastic stratum resting on an inhomogeneous elastic substrate with a parabolic non-uniform interface. Solving the coupled two-dimensional boundary value problem through Fourier transforms and perturbation analysis produces a closed-form dispersion equation relating wave velocity to wavenumber and physical/geometrical parameters, which reduces identically to the classical Love wave equation when interface non-uniformity vanishes.';
