status: complete (Q1-Q30)

You may refer to the information given below when you need to work on some of the questions.

| Name of constants | Symbol | Value |
|---|---|---|
| Acceleration due to gravity | $g$ | $10\ \text{m/s}^2$ |
| Mass of proton | $m_p$ | $1.67 \times 10^{-27}\ \text{kg}$ |
| The charge of electron | $e^-$ | $-1.6 \times 10^{-19}\ \text{C}$ |
| Mass of electron | $m_e$ | $9.11 \times 10^{-31}\ \text{kg}$ |
| Universal gravitational constant | $G$ | $6.67 \times 10^{-11}\ \text{Nm}^2/\text{kg}^2$ |
| Mass of the Earth | $M_E$ | $6 \times 10^{24}\ \text{kg}$ |
| Radius of the Earth | $R_E$ | $6.4 \times 10^{6}\ \text{m}$ |
| Density of water | $\rho$ | $1000\ \text{kg/m}^3$ |
| Molar gas constant | $R$ | $8.314\ \text{J/mol.K}$ |
| permittivity of vacuum | $\varepsilon_o$ | $8.85 \times 10^{-12}\ \text{F/m}$ |
| Magnetic permeability of free space | $\mu_o$ | $4\pi \times 10^{-7}\ \text{Tm/A}$ |
| Coulomb's constant | $K$ | $9 \times 10^{9}\ \text{Nm}^2/\text{C}^2$ |
| Planck's constant | $h$ | $6.63 \times 10^{-34}\ \text{Js}$ |
| Specific latent heat of fusion for ice | $L_f$ | $3.3 \times 10^{5}\ \text{J/kg}$ |
| Thermal conductivity of copper | $K_{cu}$ | $385\ \text{W/m.K}$ |
| Thermal conductivity of brass | $K_{Bu}$ | $109\ \text{W/m.K}$ |
| Pi | $\pi$ | $3.14$ |
| $\sin 30^\circ = \cos 60^\circ = 0.5$ | | |
| $\sin 60^\circ = \cos 30^\circ = 0.87$ | | |
| $\sin 37^\circ = \cos 53^\circ = 0.6$ | | |
| $\sin 53^\circ = \cos 37^\circ = 0.8$ | | |

## Q1

Lenz's law states that the direction of the induced current in a loop is in such a way that the current

A. is in opposite direction to that of the applied magnetic field that is causing it.

B. creates a magnetic field that reinforces the change in magnetic flux through the loop.

C. is in the same direction as that of the applied magnetic field that is causing it.

D. creates a magnetic field that opposes the change in magnetic flux through the loop.

Answer: D

Nature resists any change in magnetic flux, and Lenz's law expresses that resistance as a consequence of conservation of energy: an induced current always flows in the direction that sets up its own induced magnetic field to **oppose the change in magnetic flux** that produced it ($\mathcal{E} = -N\frac{\Delta\Phi_B}{\Delta t}$).

Keep the distinction between the *applied magnetic field* and the *change in magnetic flux* clear. When the external magnetic flux through the loop is increasing, the induced magnetic field points opposite to the applied field to oppose the increase. When the external flux is decreasing, however, the induced magnetic field points in the *same* direction as the applied field to try to keep the flux from falling. That is why options A and C are each true only half the time, whereas opposing the *change* in flux (option D) always holds.

## Q2

Which one of the following statements is correct about the resistance of a conducting wire? The resistance of the wire is

A. directly proportional to the square of its length.

B. directly proportional to the square of its cross-sectional area.

C. inversely proportional to its cross-sectional area.

D. inversely proportional to its length.

Answer: C

The electrical resistance $R$ of a uniform cylindrical conductor of length $L$, cross-sectional area $A$, and resistivity $\rho$ is given by Pouillet's law:

$$R = \rho \frac{L}{A}$$

A longer wire gives drifting electrons more collisions along the path, so resistance is **directly proportional to the length $L$** ($R \propto L$). A wider wire provides more parallel paths for current to flow through, so resistance is **inversely proportional to the cross-sectional area $A$** ($R \propto \frac{1}{A}$). (Note that if the question were phrased in terms of diameter $d$ or radius $r$, where $A = \pi r^2$, resistance would be inversely proportional to $r^2$, not $A^2$.)

## Q3

Consider an ideal transformer having $N_p$ and $N_s$ turns, and voltages $V_p$ and $V_s$ in its primary and secondary coils, respectively. Which one of the following is the correct ideal transformer equation?

A. $V_p = \left(\frac{N_p}{N_s}\right)^2 V_s$

B. $\frac{V_s}{V_p} = \frac{N_p}{N_s}$

C. $\frac{N_s}{N_p} = \left(\frac{V_s}{V_p}\right)^2$

D. $\frac{V_s}{V_p} = \frac{N_s}{N_p}$

Answer: D

In an ideal transformer, the changing magnetic flux $\frac{\Delta\Phi_B}{\Delta t}$ produced by the alternating current in the primary coil is linked completely through the iron core to every turn of the secondary coil. By Faraday's law of electromagnetic induction, the induced voltage in each coil is proportional to its number of turns:

$$V_p = N_p \frac{\Delta\Phi_B}{\Delta t} \qquad \text{and} \qquad V_s = N_s \frac{\Delta\Phi_B}{\Delta t}$$

Dividing the secondary voltage by the primary voltage cancels the common rate of change of flux and gives the ideal transformer turns-ratio equation:

$$\frac{V_s}{V_p} = \frac{N_s}{N_p}$$

Do not confuse the voltage ratio with the *current* ratio ($\frac{I_s}{I_p} = \frac{N_p}{N_s}$, which is inverted because $V_p I_p = V_s I_s$, making option B the current relationship rather than the voltage relationship).

## Q4

Which one of the following statements is correct about the electrical conductivity of materials? Materials in which all the

A. outer most shell electrons are free to move within the material are semiconductors.

B. outer most shell electrons are tightly bound to its parent atom are conductors.

C. inner and outer most shell electrons are tightly bound to its parent atom are insulators.

D. inner and outer most shell electrons are free to move within the material are conductors.

Answer: C

Materials are classified as conductors, semiconductors, or insulators according to how strongly their valence (outermost-shell) electrons are bound to their parent atoms:
- In **insulators** (such as glass, rubber, and plastic), **both the inner-shell electrons and the outermost-shell (valence) electrons are tightly bound to their parent atoms** in covalent or ionic bonds, leaving a large energy gap with practically no free charge carriers to conduct electricity.
- In **conductors** (such as metals), the inner-shell core electrons remain tightly bound to the nucleus, while the *outermost valence electrons* are delocalized and free to move throughout the lattice (which shows why B and D are false).
- In **semiconductors**, valence electrons are bound at $0\ \text{K}$, and only a small fraction are thermally excited across a narrow band gap at room temperature (ruling out A).

## Q5

Which one of the following statements distinguishes precision from accuracy?

A. Accuracy measures how exact a value is whereas precision indicates how close a measured value is to the true value.

B. Precision indicates how close a measured value is to the true value, whereas accuracy refers to the closeness of repeatedly measured values to each other.

C. Precision is a measure of the closeness of repeatedly measured values to each other, whereas accuracy refers to the closeness of measured values to the true value.

D. Precision is a measure of the closeness of repeatedly measured values to each other, whereas accuracy is related to the number of significant figures.

Answer: C

In experimental measurement, **precision** and **accuracy** describe two independent qualities of data:
- **Precision** (reproducibility) measures **how close repeated measurements of the same quantity are to one another**—that is, how small the random spread or scatter is among the trials.
- **Accuracy** measures **how close a measured value (or the average of measurements) is to the true or accepted standard value** of the quantity being measured.

Option B swaps the two definitions, and option D confuses accuracy with significant figures (the number of significant figures reflects the resolution/precision of the measuring instrument, not its freedom from systematic error).

## Q6

Which of the following statements about the nature electromagnetic waves is correct? Electromagnetic waves are transverse waves produced when

A. charges are placed at rest in an electric and magnetic fields that are perpendicular to each other.

B. electric and magnetic fields are oscillating perpendicular to each other.

C. charges are placed at rest in an electric and magnetic fields that are parallel to each other.

D. electric and magnetic fields are oscillating parallel to each other.

Answer: B

By Maxwell's equations, stationary electric charges produce only a static electric field and steady currents produce only a static magnetic field; an **electromagnetic wave** is radiated only by *accelerating* (oscillating) electric charges. As the wave propagates through space, its **electric field vector ($\vec{E}$) and magnetic field vector ($\vec{B}$) oscillate sinusoidally perpendicular to each other** and perpendicular to the direction of wave travel, which is why electromagnetic waves are transverse waves.

## Q7

Three resistors are connected between points a and b as shown in the figure below.

[IMAGE: Q7 figure - circuit between points a and b with three resistors labelled 3 kΩ, 6 kΩ and 2 kΩ]

The effective resistance of the circuit is

A. $11.0\ \Omega$.

B. $1.0\ \Omega$.

C. $11.0\ \text{k}\Omega$.

D. $1.0\ \text{k}\Omega$.

FLAG: image not visible

Note: The circuit diagram showing how the $3\ \text{k}\Omega$, $6\ \text{k}\Omega$, and $2\ \text{k}\Omega$ resistors are connected between terminals $a$ and $b$ is not visible in the source text. In the standard bridge-style parallel connection where all three resistors lie in parallel between nodes $a$ and $b$, the effective resistance is $\frac{1}{R_{\text{eff}}} = \frac{1}{3\ \text{k}\Omega} + \frac{1}{6\ \text{k}\Omega} + \frac{1}{2\ \text{k}\Omega} = \frac{2 + 1 + 3}{6\ \text{k}\Omega} = 1\ \text{k}\Omega^{-1} \implies R_{\text{eff}} = 1.0\ \text{k}\Omega$ (D); if they were connected end-to-end in series, $R_{\text{eff}} = 3 + 6 + 2 = 11.0\ \text{k}\Omega$ (C).

## Q8

A concave mirror has a radius of curvature of 30.0 cm. It is positioned so that the upright image of an object is 2.0 times the size of the object. How far is the object from the mirror?

A. 15.0 cm

B. 10.0 cm

C. 7.5 cm

D. 22.5 cm

Answer: C

A concave mirror forms an **upright, magnified** image only when the object is placed inside the focal point (between the pole and the focus), and that upright image is **virtual** (located behind the mirror).

1. **Find the focal length $f$**: For a spherical mirror, the focal length is half the radius of curvature $R$:
   $$f = \frac{R}{2} = \frac{30.0\ \text{cm}}{2} = 15.0\ \text{cm}$$
2. **Use the magnification equation**: For an upright image formed by a single mirror, the linear magnification is positive, $m = +2.0$:
   $$m = -\frac{v}{u} = +2.0 \implies v = -2u$$
   (where the negative sign on $v$ confirms that the image is virtual, behind the mirror).
3. **Substitute into the mirror equation**:
   $$\frac{1}{f} = \frac{1}{u} + \frac{1}{v} = \frac{1}{u} + \frac{1}{-2u} = \frac{2 - 1}{2u} = \frac{1}{2u}$$
   Setting $\frac{1}{2u} = \frac{1}{15.0\ \text{cm}}$ gives:
   $$2u = 15.0\ \text{cm} \implies u = 7.5\ \text{cm}$$

As a sanity check, an upright image in a concave mirror requires $u < f = 15.0\ \text{cm}$, which immediately rules out $15.0\ \text{cm}$ and $22.5\ \text{cm}$. (Getting $22.5\ \text{cm}$ comes from taking $v = +2u$ for a *real, inverted* image of magnification $m = -2$.)

## Q9

In an experiment to determine the direction of the magnetic field around a long straight current-carrying wire, a student placed a small compass at point P, as shown in the diagram.

[IMAGE: Q9 figure - concentric circles around a wire carrying current I, with point P on the outer circle, and a direction key showing upward, downward, left, right]

If the direction of the current in the wire is directed out-of the page, then the magnetic needle of the compass will point

A. downward.

B. to the right.

C. upward.

D. to the left.

FLAG: image not visible

Note: The diagram showing where point P is situated on the circle around the wire (top, bottom, left, or right) is not visible in the source text. By the right-hand grip rule, when the thumb points out of the page in the direction of current $I$, the fingers curl counterclockwise in the plane of the page: thus a compass needle at point P points to the left if P is at the top of the circle (D), downward if P is on the left side (A), to the right if P is at the bottom (B), and upward if P is on the right side (C).

## Q10

A combination of logic gate is constructed from an NAND gate and an OR gate, as shown in the diagram below.

[IMAGE: Q10 figure - logic circuit with a NAND gate and an OR gate, inputs P and Q, one Output]

The truth table for the logic circuit shown above is

A.

| P | Q | Output |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 0 |

B.

| P | Q | Output |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

C.

| P | Q | Output |
|---|---|---|
| 0 | 0 | 1 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

D.

| P | Q | Output |
|---|---|---|
| 0 | 0 | 1 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

FLAG: image not visible

Note: The logic circuit diagram showing how inputs P and Q are connected to the inputs of the NAND gate and the OR gate, and which gate drives the final Output, is not visible in the source file. For instance, if the NAND gate receives $(P, Q)$ and feeds into an OR gate whose other input is $P$ or $Q$ (or $P+Q$), then $\text{Output} = \overline{P\cdot Q} + (P+Q) = 1$ for all four input combinations, which corresponds to truth table D.

## Q11

When a force F is applied to a wire of length L fixed at one end, the wire extends by x. The tensile strain of the wire is

A. the applied force F divided by the extension.

B. the product of the force F and the extension x.

C. the extension x divided by the length L.

D. the length L divided by the extension x.

Answer: C

**Tensile strain** ($\varepsilon$) measures the fractional deformation of a body under tension—how much the wire stretches relative to its original unstretched length:

$$\text{Tensile strain } (\varepsilon) = \frac{\text{Extension}}{\text{Original length}} = \frac{x}{L}$$

Because it is the ratio of two lengths, tensile strain is a dimensionless quantity with no unit. The applied force $F$ enters into *tensile stress* ($\sigma = \frac{F}{A}$) and elastic potential energy ($U = \frac{1}{2}Fx$), not into tensile strain.

## Q12

Which one of the following factors does **NOT** affect the moment of inertia of an object?

A. The angular speed of the object

B. The mass of the object

C. The axis about which the object is rotating

D. The size of the object

Answer: A

The **moment of inertia ($I = \sum m_i r_i^2$)** is the rotational analogue of mass, measuring a rigid body's geometric resistance to changes in its rotational motion. From $I = \sum m_i r_i^2$, the moment of inertia depends solely on three geometric and material properties of the body:
1. The total **mass** of the object ($m$).
2. The **size and shape** (how far the mass is distributed from the axis, $r$).
3. The position and orientation of the **axis of rotation**.

Just as the mass $m$ of an object in linear motion does not depend on how fast the object is moving ($v$), the moment of inertia $I$ is an intrinsic property of the rigid body and its axis, and **does NOT depend on the angular speed ($\omega$)** at which it rotates.

## Q13

Which of the following describes the difference between static and dynamic equilibrium? In static equilibrium,

A. acceleration is zero, whereas in dynamic equilibrium the acceleration increases uniformly.

B. an object moves with constant velocity, whereas in dynamic equilibrium, an object is at rest.

C. an object is at rest, whereas in dynamic equilibrium, the object moves with constant velocity.

D. an object moves with constant acceleration, whereas in dynamic equilibrium, the object is at rest.

Answer: C

A body is in mechanical **equilibrium** whenever the net force and net torque acting on it are zero ($\sum \vec{F} = \vec{0}$ and $\sum \vec{\tau} = \vec{0}$), which means its linear and angular **accelerations are zero** in *both* static and dynamic equilibrium:
- **Static equilibrium**: The object is completely **at rest** ($\vec{v} = \vec{0}$ and $\vec{\omega} = \vec{0}$) with zero net force and zero net torque.
- **Dynamic equilibrium**: The object is **moving with constant velocity** (constant speed in a straight line, $\vec{v} = \text{constant} \ne \vec{0}$, or rotating at constant angular velocity) with zero net force and zero net torque.

Option B swaps the two definitions, and options A and D wrongly include non-zero acceleration.

## Q14

About an axis of rotation perpendicular to a plane of a couple, the forces in a couple produce

A. torques in opposite direction.

B. torques in the same direction.

C. no torque.

D. non-zero resultant force.

Answer: B

A **couple** consists of two forces of equal magnitude that act in opposite linear directions along parallel, non-collinear lines of action (for example, two hands pushing opposite sides of a steering wheel in opposite directions).

Because the two forces are equal and opposite ($\vec{F}_1 = -\vec{F}_2$), their **resultant linear force is zero** ($\sum \vec{F} = \vec{0}$, ruling out D). However, because they act on opposite sides of the rotation axis in opposite linear directions, both forces tend to twist the body in the **same rotational sense** (either both clockwise or both counterclockwise). Consequently, the two forces in a couple produce **torques in the same direction** that add together to give a non-zero net torque ($\tau = Fd$).

## Q15

Which one of the following statements describes the difference between heat and temperature?

A. Heat is a measure of the average kinetic energy, whereas temperature is a flow of energy from hotter to colder object.

B. Heat is an energy that flows spontaneously from colder to hotter object, whereas temperature is the degree of hotness and coldness.

C. Heat is a transfer of energy due to temperature difference, whereas temperature is a measure of the average kinetic energy.

D. Heat is measured with a thermometer in Kelvin, whereas temperature is measured with a Calorimeter in Joule.

Answer: C

**Heat** and **temperature** are distinct thermal concepts:
- **Heat ($Q$)** is thermal energy in transit—**the transfer of energy from one body to another solely as a result of a temperature difference between them** (flowing spontaneously from the hotter object to the colder object, measured in joules with a calorimeter).
- **Temperature ($T$)** is a state property that indicates the degree of hotness or coldness of a body and is directly proportional to the **average random translational kinetic energy** of its particles (measured in kelvin or degrees Celsius with a thermometer).

Option A and option D swap the two concepts, and option B violates the second law of thermodynamics by stating that heat flows spontaneously from colder to hotter.

## Q16

Which one of the following statements does **NOT** describe the relationship of physics with biology?

A. Both physics and biology are mainly concerned in the interaction of large number of particles.

B. Newtonian mechanics and biology are used to explain why cheetah is fastest animal.

C. Physics and biology are interrelated to each other in the study of vision and color detection.

D. Physics and biology used to study how air vibrates in vocal cords.

Answer: A

Biophysics applies the laws of physics to explain how living organisms function:
- **Biomechanics (Option B)** applies Newtonian mechanics (forces, torque at joints, stride length, and acceleration) to animal locomotion, such as how a cheetah achieves top speed.
- **Optics of vision (Option C)** combines physical optics (refraction by the cornea and lens, photoreceptor absorption of light wavelengths) with neurobiology to explain vision and color detection.
- **Bioacoustics (Option D)** combines the physics of standing sound waves and vibrating membranes with anatomy to explain how vocal cords produce speech.

Statement A does **not** describe how physics relates to biology; biology studies living cells, organisms, and ecosystems rather than merely being defined as "the interaction of a large number of particles."

## Q17

Which one of the following is a correct relation of physics with medicine?

A. Physics is a branch of medicine that sets standards during medical diagnosis.

B. A discipline called medical physics deals with principles of physics in medical diagnosis.

C. Modern medical imaging instrument are developed with knowledge of medicine and later used by physics.

D. Medicine is a branch of physics dealing with nuclear reaction.

Answer: B

**Medical physics** is an interdisciplinary applied branch of physics that applies physical principles, methods, and technologies—such as X-ray radiography, computed tomography (CT), magnetic resonance imaging (MRI), ultrasound, laser surgery, and radiation therapy—to **medical diagnosis and treatment**.

Physics is not a sub-branch of medicine (ruling out A), nor is medicine a branch of nuclear physics (ruling out D), and imaging instruments like X-rays, MRI, and ultrasound were discovered in physics laboratories first and then adapted for medical diagnosis (reversing C).

## Q18

A ball is released from a height h. It then rises to a maximum height of $\frac{1}{2}h$ after collision with the ground. Neglecting air resistance, which one of the following statements is correct about the ball's mechanical energy?

A. Mechanical energy after collision is greater than mechanical energy before collision.

B. Mechanical energy before collision is equal to after collision.

C. Mechanical energy after collision is less than mechanical energy before collision.

D. Mechanical energy of the ball increases while moving downward, but decreases while moving upward.

Answer: C

At the instant the ball is released from rest at height $h$ (and at the highest point of its bounce, $\frac{1}{2}h$), its kinetic energy is zero ($K = 0$), so its total mechanical energy $E = K + U$ equals its gravitational potential energy:
- **Mechanical energy before the collision**:
  $$E_{\text{before}} = mgh$$
- **Mechanical energy after the collision**:
  $$E_{\text{after}} = mg\left(\frac{1}{2}h\right) = \frac{1}{2}mgh$$

Because the collision with the floor is **inelastic**, half of the ball's initial mechanical energy is converted into thermal energy (heat), sound, and internal deformation during the impact. Therefore, **the mechanical energy after the collision is less than the mechanical energy before the collision** ($E_{\text{after}} < E_{\text{before}}$). (Note also that while the ball is in free flight through the air with air resistance neglected, its total mechanical energy remains *constant*, ruling out D.)

## Q19

A glass tube of radius 30 mm is inserted in a bowl which contains methyl iodide of density $2.28\ \text{kg/m}^3$. If the contact angle of the methyl iodide in the tube is $30^\circ$ and the surface tension is $0.26\ \text{N/m}$, how much height does the methyl iodide rises through the tube?

A. $6.6\ \text{m}$

B. $0.066\ \text{m}$

C. $0.52\ \text{m}$

D. $0.66\ \text{m}$

Answer: D

When a narrow capillary tube of inner radius $r$ is dipped into a liquid of density $\rho$ and surface tension $\gamma$ that wets the glass with contact angle $\theta$, the upward vertical component of the surface-tension force around the circumference of the meniscus ($2\pi r \gamma \cos\theta$) supports the weight of the liquid column of height $h$ ($\pi r^2 h \rho g$). Equating the two gives **Jurin's capillary-rise formula**:

$$h = \frac{2\gamma \cos\theta}{\rho g r}$$

Convert the radius to SI units and substitute the values given in the question and constants table ($r = 30\ \text{mm} = 0.030\ \text{m}$, $\rho = 2.28\ \text{kg/m}^3$, $\gamma = 0.26\ \text{N/m}$, $\cos 30^\circ = 0.87$, and $g = 10\ \text{m/s}^2$):

$$h = \frac{2 \times (0.26\ \text{N/m}) \times 0.87}{(2.28\ \text{kg/m}^3) \times (10\ \text{m/s}^2) \times (0.030\ \text{m})}$$

$$h = \frac{0.4524}{0.684} \approx 0.661\ \text{m} \approx 0.66\ \text{m}$$

So the liquid rises to a height of **$0.66\ \text{m}$**, matching option D. (Be careful to convert $r = 30\ \text{mm}$ to $0.030\ \text{m}$; a decimal-place slip in converting millimeters to meters produces the distractors $6.6\ \text{m}$ or $0.066\ \text{m}$.)

## Q20

Two rods, one made of brass and the other made of copper, are joined end to end. The length of the brass section is 0.2 m and the length of the copper section is 0.8 m. Each segment has cross-sectional area $0.005\ \text{m}^2$. The free end of the brass segment is kept at $100^\circ\text{C}$ and the free end of the copper segment is kept at $0^\circ\text{C}$. If the rate of heat flow is the same through both rods, what is the temperature of a point where the two segments are joined? ($k_{cu} = 385$ W/m.K, $k_{br} = 109$ W/m.K)

A. $100\ ^\circ\text{C}$

B. $53\ ^\circ\text{C}$

C. $50\ ^\circ\text{C}$

D. $10.2\ ^\circ\text{C}$

Answer: B

Heat moves through a solid rod by thermal conduction, and according to Fourier's law, the steady-state rate of heat flow $H = \frac{\Delta Q}{\Delta t}$ through a uniform rod is:

$$H = \frac{kA\,\Delta T}{L}$$

Here $k$ is the thermal conductivity of the material, $A$ is the cross-sectional area, $\Delta T$ is the temperature difference between the two ends of the rod, and $L$ is the rod's length.

Because the brass and copper rods are joined in series end to end and heat flow has reached steady state, energy cannot accumulate at the junction: the rate of heat conduction entering the junction through the brass rod must equal the rate of heat conduction leaving the junction through the copper rod ($H_{\text{brass}} = H_{\text{copper}}$). Let $T$ be the unknown junction temperature (between $0^\circ\text{C}$ and $100^\circ\text{C}$). Then the temperature drop across the brass is $100 - T$ and the drop across the copper is $T - 0$:

$$\frac{k_{br} A (100 - T)}{L_{br}} = \frac{k_{cu} A (T - 0)}{L_{cu}}$$

Since both segments have the same cross-sectional area ($A = 0.005\ \text{m}^2$), $A$ cancels out from both sides:

$$\frac{109\,(100 - T)}{0.2} = \frac{385\,(T - 0)}{0.8}$$

Dividing each thermal conductivity by its length gives $545$ on the left and $481.25$ on the right (or multiplying both sides by $0.8$ gives $4 \times 109(100 - T) = 385T$):

$$545\,(100 - T) = 481.25\,T$$

$$54{,}500 = (545 + 481.25)\,T = 1026.25\,T \implies T = \frac{54{,}500}{1026.25} \approx 53.1^\circ\text{C} \approx 53\ ^\circ\text{C}$$

Notice why the answer is so close to $50^\circ\text{C}$ without equaling $50^\circ\text{C}$: copper conducts heat about $3.53$ times better than brass ($\frac{385}{109} \approx 3.53$), while the copper rod is $4$ times longer than the brass rod ($\frac{0.8}{0.2} = 4$). Those two opposing ratios almost cancel, putting the junction temperature just above the midpoint at **$53\ ^\circ\text{C}$**.

## Q21

A pressure applied to one point in an enclosed incompressible fluid is transmitted to all parts of the fluid without reducing in value. This is the principle of

A. Archimedes.

B. Pascal.

C. Continuity.

D. Bernoulli.

Answer: B

**Pascal's principle** (Pascal's law) states that a change in pressure applied to an enclosed, incompressible fluid at rest is transmitted undiminished to every portion of the fluid and to the walls of its container ($\Delta P_1 = \Delta P_2$, or $\frac{F_1}{A_1} = \frac{F_2}{A_2}$), which forms the operating principle of hydraulic lifts and hydraulic brakes.

Keep the four fluid principles distinct: Archimedes' principle states that the upward buoyant force equals the weight of displaced fluid; the equation of continuity ($A_1 v_1 = A_2 v_2$) expresses conservation of mass in steady fluid flow; and Bernoulli's principle ($P + \frac{1}{2}\rho v^2 + \rho g y = \text{constant}$) expresses conservation of energy in ideal fluid flow.

## Q22

Which of the following statement describes uniform motion?

A. An object moving at 30 m/s toward East and then 30 m/s toward North

B. An object moving around a circular track with constant speed of 30 m/s

C. An object moving with constant speed of 30 m/s in a straight line

D. An object, starting from rest, moving on a straight line to attain a velocity of 30 m/s

Answer: C

In kinematics, **uniform motion** means motion with **constant velocity** ($\vec{v} = \text{constant}$, so acceleration $\vec{a} = \vec{0}$). Because velocity is a vector quantity possessing both magnitude (speed) and direction, constant velocity requires *both* the speed and the direction of motion to remain unchanged—that is, **moving at constant speed in a straight line**.

In options A and B, although the speed ($30\ \text{m/s}$) is constant, the *direction* of motion changes (making a $90^\circ$ turn in A and continuously turning along a circle in B), so the velocity vector changes and the object accelerates. In option D, the speed changes from $0$ to $30\ \text{m/s}$, which is accelerated motion.

## Q23

Which of the following statement describes inertia of an object? It

A. increases with increasing mass of the object.

B. increases with an increasing velocity of the object.

C. makes to change state of rest of the object.

D. is a physical quantity which has a unit of mass.

Answer: A

**Inertia** is the natural tendency of an object to *resist* any change in its state of rest or uniform motion in a straight line (Newton's first law of motion). **Mass** is the quantitative measure of an object's translational inertia: the greater the mass of an object, the greater its inertia and the harder it is to change its velocity. Therefore, **inertia increases with increasing mass of the object**.

Look at the traps in the other options: inertia depends only on mass, never on velocity (ruling out B); inertia *resists* changing the state of rest rather than causing a change (ruling out C); and inertia is a property quantified by mass rather than a separate derived physical quantity (ruling out D).

## Q24

Two objects, object A of mass $m$ and object B of mass $2m$ are placed at heights of $h_1$ and $h_2$, respectively, from the surface of the earth. Assuming that the gravitational field strength is constant, the potential energy of object A is twice of that of object B, if

A. $h_1 = \frac{1}{2}h_2$.

B. $h_1 = 2h_2$.

C. $h_1 = \frac{1}{4}h_2$.

D. $h_1 = 4h_2$.

Answer: D

Near the surface of the Earth where the gravitational field strength $g$ is uniform, the gravitational potential energy of a mass $M$ at height $h$ is $U = Mgh$. Write the gravitational potential energy for each object:
- For object A (mass $m$, height $h_1$):
  $$U_A = mgh_1$$
- For object B (mass $2m$, height $h_2$):
  $$U_B = (2m)gh_2 = 2mgh_2$$

We are given that the potential energy of object A is twice that of object B ($U_A = 2U_B$):
$$mgh_1 = 2\,(2mgh_2) = 4mgh_2$$

Dividing both sides by $mg$ yields:
$$h_1 = 4h_2$$

Because object A has half the mass of object B, it must be placed at $4$ times the height in order to have $2$ times as much gravitational potential energy.

## Q25

A car travels 60 m north and then 80 m west. What is the magnitude of the resultant displacement of the car from its starting point?

A. 100 m

B. 140 m

C. 20 m

D. 4800 m

Answer: A

Displacement is a vector pointing along the straight line from the initial starting point to the final position. Because North and West are perpendicular directions ($90^\circ$ apart), the two displacement vectors $\vec{d}_1 = 60\ \text{m North}$ and $\vec{d}_2 = 80\ \text{m West}$ form the two legs of a right-angled triangle, and the resultant displacement $\vec{d} = \vec{d}_1 + \vec{d}_2$ is the hypotenuse.

By the Pythagorean theorem (or recognizing the $3\text{–}4\text{–}5$ right triangle scaled by $20$):

$$d = \sqrt{d_1^2 + d_2^2} = \sqrt{(60\ \text{m})^2 + (80\ \text{m})^2} = \sqrt{3600 + 6400} = \sqrt{10{,}000} = 100\ \text{m}$$

Notice that $140\ \text{m}$ ($60 + 80$) in option B is the total scalar *distance* traveled along the path rather than the magnitude of the resultant *displacement*.

## Q26

The velocity-time graph of an object moving along a straight line toward east is described by the figure shown below.

[IMAGE: Q26 figure - velocity-time graph, V (m/s) on the vertical axis and t (s) on the horizontal axis]

What is the total displacement moved by the object?

A. 450 m East

B. 375 m East

C. 525 m East

D. 600 m East

FLAG: image not visible

Note: The velocity-time ($V\text{–}t$) graph figure for Q26 is not visible in the source text, so the numerical coordinates of the velocity segments cannot be read. The total displacement is found by calculating the total geometric area (typically a trapezoid or a sum of triangles and rectangles) under the $V\text{–}t$ curve.

## Q27

A person of mass 75 kg experiences a net force of 400 N when placed in an upward accelerating lift. What is its apparent weight?

A. 350 N

B. 1150 N

C. 400 N

D. 750 N

Answer: B

A person's **apparent weight** in a lift (elevator) is the upward **normal contact force ($F_N$)** that the floor (or a weighing scale on the floor) exerts on the person.

Two vertical forces act on the person of mass $m = 75\ \text{kg}$: the upward normal force $F_N$ and the downward gravitational weight $W = mg = (75\ \text{kg})(10\ \text{m/s}^2) = 750\ \text{N}$. Because the lift is accelerating **upward**, the upward normal force $F_N$ is larger than the downward weight $mg$, and Newton's second law in the upward direction gives:

$$F_{\text{net}} = F_N - mg$$

We are already given that the upward net force is $F_{\text{net}} = ma = 400\ \text{N}$. Solving for the apparent weight $F_N$:

$$F_N = mg + F_{\text{net}} = 750\ \text{N} + 400\ \text{N} = 1150\ \text{N}$$

As a quick check, when an elevator accelerates *upward*, you feel heavier than your normal weight ($750\ \text{N}$), so the apparent weight must be greater than $750\ \text{N}$—which immediately singles out $1150\ \text{N}$ ($350\ \text{N}$ in A would be the apparent weight if the lift were accelerating *downward*).

## Q28

A block of mass 20 kg is pushed horizontally, at constant speed, along a rough horizontal floor over a distance of 5 m. If coefficient of kinetic friction between the block and the surface is 0.4, what is the amount of work done by friction?

A. - 1000 J

B. - 100 J

C. - 40 J

D. - 400 J

Answer: D

The work done by a constant force $\vec{F}$ over a straight displacement $\vec{d}$ is $W = Fd\cos\theta$, where $\theta$ is the angle between the force and the displacement.

1. **Find the normal force and kinetic friction force**: On a flat horizontal floor with no vertical acceleration, the upward normal force balances the block's weight:
   $$F_N = mg = (20\ \text{kg})(10\ \text{m/s}^2) = 200\ \text{N}$$
   The magnitude of the kinetic friction force is:
   $$f_k = \mu_k F_N = 0.4 \times 200\ \text{N} = 80\ \text{N}$$
2. **Calculate the work done by friction**: Because kinetic friction always opposes the sliding motion, $\vec{f}_k$ points in the direction exactly opposite to the displacement $\vec{d}$ ($\theta = 180^\circ$, so $\cos 180^\circ = -1$):
   $$W_f = f_k d \cos 180^\circ = -(80\ \text{N})(5\ \text{m}) = -400\ \text{J}$$

(If you forget to multiply by $g = 10\ \text{m/s}^2$, you get $-40\ \text{J}$ in option C; and if you forget to multiply by $\mu_k = 0.4$, you get $-1000\ \text{J}$ in option A.)

## Q29

A 200N force is required to be applied at one end of a 1m long lever, 80cm from its fulcrum, in order to lift a load of 600N placed at the other end as shown the figure below.

[IMAGE: Q29 figure - lever on a fulcrum, labelled Effort = 200 N at one end with 80 cm marked, and Load = 600 N at the other end]

What is the efficiency of the lever?

A. 83%

B. 75%

C. 17%

D. 25%

Answer: B

The **efficiency ($\eta$)** of any simple machine such as a lever is the ratio of its **Actual Mechanical Advantage ($\text{AMA}$)** to its **Velocity Ratio ($\text{VR}$, or Ideal Mechanical Advantage)**, expressed as a percentage:

$$\eta = \frac{\text{AMA}}{\text{VR}} \times 100\%$$

All the required dimensions and forces are stated in the problem:
1. **Actual Mechanical Advantage ($\text{AMA}$)** is the ratio of the load lifted ($L = 600\ \text{N}$) to the effort applied ($E = 200\ \text{N}$):
   $$\text{AMA} = \frac{L}{E} = \frac{600\ \text{N}}{200\ \text{N}} = 3$$
2. **Velocity Ratio ($\text{VR}$)** for a lever is the ratio of the effort arm ($d_E$, distance from the effort end to the fulcrum) to the load arm ($d_L$, distance from the load end to the fulcrum). Since the entire lever is $1\ \text{m} = 100\ \text{cm}$ long and the effort at one end is $d_E = 80\ \text{cm}$ from the fulcrum, the load at the opposite end is at a distance $d_L = 100\ \text{cm} - 80\ \text{cm} = 20\ \text{cm}$ from the fulcrum:
   $$\text{VR} = \frac{d_E}{d_L} = \frac{80\ \text{cm}}{20\ \text{cm}} = 4$$
3. **Calculate the efficiency**:
   $$\eta = \frac{\text{AMA}}{\text{VR}} \times 100\% = \frac{3}{4} \times 100\% = 75\%$$

## Q30

A substance with a mass of 2kg has a volume of $2.5\times10^{-3}\ \text{m}^3$. What is the relative density of the substance?

A. 1.25

B. 0.8

C. 8.0

D. 80

Answer: B

**Relative density** (also called specific gravity) is the dimensionless ratio of the density of a substance ($\rho_s$) to the density of a reference substance—standardly water at $4^\circ\text{C}$ ($\rho_w = 1000\ \text{kg/m}^3$):

$$\text{Relative density} = \frac{\rho_s}{\rho_w}$$

1. First calculate the density $\rho_s$ of the substance from its mass $m = 2\ \text{kg}$ and volume $V = 2.5 \times 10^{-3}\ \text{m}^3$:
   $$\rho_s = \frac{m}{V} = \frac{2\ \text{kg}}{2.5 \times 10^{-3}\ \text{m}^3} = 0.8 \times 10^3\ \text{kg/m}^3 = 800\ \text{kg/m}^3$$
2. Now divide by the density of water ($\rho_w = 1000\ \text{kg/m}^3$):
   $$\text{Relative density} = \frac{800\ \text{kg/m}^3}{1000\ \text{kg/m}^3} = 0.8$$

(Notice that option A, $1.25 = \frac{1000}{800}$, comes from inverting the fraction!)
