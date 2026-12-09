status: complete (Q31-Q60)

## Q31

The gauge pressure at a point in a fluid at rest is defined as

A. the actual pressure at a given point relative to absolute vacuum.

B. the sum of absolute pressure and atmospheric pressure.

C. the pressure difference between the absolute pressure and the atmospheric pressure.

D. the atmospheric pressure difference between sea level and the local area at which the fluid exists.

Answer: C
Fluid pressure is commonly reported in two ways: **absolute pressure** ($P_{\text{abs}}$), which is the total pressure measured relative to a perfect vacuum (zero pressure), and **gauge pressure** ($P_{\text{gauge}}$), which is the pressure measured relative to the surrounding atmospheric pressure ($P_{\text{atm}}$):
$$P_{\text{gauge}} = P_{\text{abs}} - P_{\text{atm}}$$
Most everyday pressure gauges (such as a tire gauge or blood-pressure cuff) register zero when open to the atmosphere because they measure the excess pressure above atmospheric pressure. Option A defines absolute pressure rather than gauge pressure.

## Q32

How do we use manometer to measure pressure of a given gas? We use in such a way that

A. the principle of the hydrostatic equilibrium is considered to measure the pressure of unknown gas.

B. the pressure at the surface of open end manometer is the same as the gas pressure in closed tube.

C. the gauge pressure equals the atmospheric pressure.

D. the gauge pressure in a fluid in the open end equals the gas pressure in closed tube.

Answer: A
An open-tube manometer is a U-shaped tube partially filled with a liquid of known density $\rho$. One arm is connected to the container holding the gas of unknown pressure $P$, and the other arm is open to the atmosphere at pressure $P_{\text{atm}}$. Once the liquid column comes to rest, the measurement relies on the **principle of hydrostatic equilibrium**: at any two points at the same horizontal level within a continuous static fluid, the pressures are equal. Equating the pressures at the level of the lower meniscus gives
$$P = P_{\text{atm}} + \rho g h$$
(or $P = P_{\text{atm}} - \rho g h$ if the gas side has the higher liquid level), allowing the unknown gas pressure to be determined from the height difference $h$.

## Q33

Consider two balls A and B are projected with the same velocity, $v_0$ at angles $\theta_1$ and $\theta_2$, respectively, $0<\theta_1<45^\circ$ and $45^\circ<\theta_2<90^\circ$. Which one of the following statements is correct about the motion of the balls?

A. The range of ball A is smaller than its maximum height.

B. Ball A takes longer time than ball B to reach its maximum height.

C. Both balls have equal speed at their respective maximum height.

D. The two balls cover equal ranges when $\theta_1+\theta_2 = 90^\circ$.

Answer: D
For a projectile launched over level ground with initial speed $v_0$ at launch angle $\theta$, the horizontal range is
$$R(\theta) = \frac{v_0^2 \sin(2\theta)}{g}$$
If the two launch angles are complementary ($\theta_1 + \theta_2 = 90^\circ$, so $\theta_2 = 90^\circ - \theta_1$), then
$$\sin(2\theta_2) = \sin(180^\circ - 2\theta_1) = \sin(2\theta_1)$$
which means $R(\theta_1) = R(\theta_2)$: complementary launch angles with the same initial speed always produce equal horizontal ranges.
- **Why A is wrong:** Since $\frac{h_{\max}}{R} = \frac{\tan\theta}{4}$ and $0 < \theta_1 < 45^\circ \implies \tan\theta_1 < 1$, the maximum height of ball A is less than $\frac{1}{4}$ of its range.
- **Why B is wrong:** The time to reach maximum height is $t = \frac{v_0\sin\theta}{g}$; because $\theta_1 < \theta_2$, $\sin\theta_1 < \sin\theta_2$, so ball A takes less time than ball B.
- **Why C is wrong:** At maximum height, $v_y = 0$ and the speed equals $v_x = v_0\cos\theta$, which differs because $\cos\theta_1 > \cos\theta_2$.

## Q34

A car initially traveling at speed of 20 m/s undergoes a constant deceleration of magnitude $1.5\ \text{m/s}^2$. If the radius of each tire is 0.3 m, how many revolutions does each tire make, without slipping, before the car comes to rest?

A. 444.4 rev

B. 70.77 rev

C. 44.44 rev

D. 133.33 rev

Answer: B
1. **Find the total stopping distance $s$:** Using the time-independent kinematic equation $v^2 = v_0^2 + 2as$ with $v_0 = 20\ \text{m/s}$, $v = 0$, and $a = -1.5\ \text{m/s}^2$:
   $$s = \frac{v^2 - v_0^2}{2a} = \frac{0 - (20\ \text{m/s})^2}{2(-1.5\ \text{m/s}^2)} = \frac{400}{3}\ \text{m} \approx 133.33\ \text{m}$$
   (Notice that option D is a trap showing the linear stopping distance in metres rather than the number of revolutions.)
2. **Convert linear distance into revolutions:** When a wheel of radius $r = 0.3\ \text{m}$ rolls without slipping, the linear distance covered per full revolution equals its circumference $2\pi r$:
   $$N = \frac{s}{2\pi r} = \frac{400 / 3\ \text{m}}{2 \times 3.14 \times 0.3\ \text{m}} = \frac{400}{5.652} \approx 70.77\ \text{rev}$$

## Q35

A constant tangential force is applied on a rim of uniform solid disk of mass m = 50 kg and radius r = 0.5 m. If the angular speed of the disk changes by 1 rev/s within 2.0 s, what is the magnitude of the torque produced by the force? (moment of inertia of disk $I=\frac{mr^2}{2}$)

A. 19.6 Nm

B. 39.3 Nm

C. 3.125 Nm

D. 8.25 Nm

Answer: A
By Newton's second law for rotation, the net torque acting on a rigid body rotating about a fixed axis is $\tau = I\alpha$:
1. **Moment of inertia of the solid disk:**
   $$I = \frac{1}{2}mr^2 = \frac{1}{2}(50\ \text{kg})(0.5\ \text{m})^2 = 6.25\ \text{kg}\cdot\text{m}^2$$
2. **Angular acceleration $\alpha$ in $\text{rad/s}^2$:** Since $1\ \text{rev} = 2\pi\ \text{rad}$, a change in angular speed of $\Delta\omega = 1\ \text{rev/s} = 2\pi\ \text{rad/s}$ over $\Delta t = 2.0\ \text{s}$ gives
   $$\alpha = \frac{\Delta\omega}{\Delta t} = \frac{2\pi\ \text{rad/s}}{2.0\ \text{s}} = \pi\ \text{rad/s}^2 \approx 3.14\ \text{rad/s}^2$$
3. **Magnitude of the torque:**
   $$\tau = I\alpha = \left(6.25\ \text{kg}\cdot\text{m}^2\right)\left(3.14\ \text{rad/s}^2\right) = 19.625\ \text{N}\cdot\text{m} \approx 19.6\ \text{Nm}$$
(Option C, $3.125\ \text{Nm}$, is the trap obtained if $\Delta\omega$ is left in $\text{rev/s}$ instead of converting to $\text{rad/s}$.)

## Q36

A loop of 0.1 m wide in diameter is placed in xy-plane in uniform magnetic field of 0.6 T that is perpendicular to the plane of the loop. What is the net magnetic flux through the coil?

A. $1.9\times10^{-2}$ Wb

B. $5.6\times10^{-2}$ Wb

C. $4.7\times10^{-3}$ Wb

D. $9.4\times10^{-3}$ Wb

Answer: C
The magnetic flux $\Phi_B$ through a flat loop of area $A$ in a uniform magnetic field $\vec{B}$ is
$$\Phi_B = BA\cos\theta$$
where $\theta$ is the angle between $\vec{B}$ and the area normal vector $\hat{n}$. Since the magnetic field is perpendicular to the plane of the loop, it is parallel to the normal vector ($\theta = 0^\circ$, so $\cos 0^\circ = 1$).
With diameter $d = 0.1\ \text{m}$, the radius of the circular loop is $r = \frac{d}{2} = 0.05\ \text{m}$, giving area
$$A = \pi r^2 = 3.14 \times (0.05\ \text{m})^2 = 7.85 \times 10^{-3}\ \text{m}^2$$
Multiplying by $B = 0.6\ \text{T}$:
$$\Phi_B = (0.6\ \text{T})\left(7.85 \times 10^{-3}\ \text{m}^2\right) = 4.71 \times 10^{-3}\ \text{Wb} \approx 4.7 \times 10^{-3}\ \text{Wb}$$
(Option A, $1.9 \times 10^{-2}\ \text{Wb}$, is the trap from plugging the diameter $0.1\ \text{m}$ into $\pi r^2$ instead of the radius $0.05\ \text{m}$.)

## Q37

A 12 V voltage source is connected across the primary coil of a transformer having 600 turns. If the secondary coil of a transformer has 1000 turns, what voltage appears across the secondary coil?

A. 72.0 V

B. 7.2 V

C. 12.0 V

D. 20.0 V

Answer: D
For an ideal transformer operating on an alternating voltage source, the ratio of the secondary voltage $V_s$ to the primary voltage $V_p$ equals the turns ratio $\frac{N_s}{N_p}$:
$$\frac{V_s}{V_p} = \frac{N_s}{N_p} \implies V_s = V_p \frac{N_s}{N_p}$$
Substituting $V_p = 12\ \text{V}$, $N_p = 600\ \text{turns}$, and $N_s = 1000\ \text{turns}$:
$$V_s = (12\ \text{V}) \times \frac{1000}{600} = 20.0\ \text{V}$$

## Q38

The following table shows the density of different objects at $20^\circ\text{C}$.

| substance | Density in $\text{kg/m}^3$ | substance | Density in $\text{kg/m}^3$ |
|---|---|---|---|
| Water | 1000 | Gold | 19300 |
| Seawater | 1025 | Bone | 1800 |
| Blood | 1060 | Air | 1.29 |
| Gasoline | 680 | Copper | 8920 |
| Ice ($0^\circ\text{C}$) | 916 | Iron | 7860 |

Based on the information given in the table, if we identify substances that sink and float with respect to other substance,

A. bone, iron and seawater will sink in water.

B. water, gasoline and ice will sink into seawater.

C. gasoline, ice and blood floats on the surface of water.

D. gold, blood and copper floats in gasoline.

Answer: A
By Archimedes' principle, an object or immiscible substance placed in a fluid of density $\rho_{\text{fluid}}$ **sinks** if its density is greater than that of the fluid ($\rho_{\text{object}} > \rho_{\text{fluid}}$) and **floats** if its density is less than that of the fluid ($\rho_{\text{object}} < \rho_{\text{fluid}}$):
- **A:** The density of water is $1000\ \text{kg/m}^3$. Bone ($1800\ \text{kg/m}^3$), iron ($7860\ \text{kg/m}^3$), and seawater ($1025\ \text{kg/m}^3$) all have densities greater than $1000\ \text{kg/m}^3$, so all three sink in pure water.
- **B:** Water ($1000$), gasoline ($680$), and ice ($916$) are all *less* dense than seawater ($1025$), so they float in seawater rather than sinking.
- **C:** Gasoline ($680$) and ice ($916$) float on water, but blood ($1060 > 1000$) is denser than water and sinks.
- **D:** Gold ($19300$), blood ($1060$), and copper ($8920$) are all denser than gasoline ($680$), so they sink in gasoline.

## Q39

Which one of the following statements differentiates emitter, collector and base of a transistor?

A. The collector region is heavily doped as compared with emitter and base.

B. The emitter region is heavily doped as compared with base and collector.

C. The three parts; emitter, base and collector are equally doped.

D. The base region is heavily doped as compared with base and collector.

Answer: B
A bipolar junction transistor (BJT) consists of three doped semiconductor regions—the **emitter**, the **base**, and the **collector**—designed with distinct sizes and doping concentrations to maximize current gain:
- **Emitter:** **Most heavily doped** of the three regions so that it injects a large concentration of majority charge carriers into the base.
- **Base:** Very thin and **very lightly doped** so that nearly all carriers injected from the emitter pass across the base into the collector without recombining.
- **Collector:** **Moderately doped** (between the emitter and the base) and physically the **largest** region so that it can collect the carriers and dissipate heat efficiently.

## Q40

The following figure shows a switch of circuit consisting of a battery source, two switches represented by letters A and B, and a light bulb Y.

[IMAGE: Q40 figure - circuit with a battery (+ and - marked), switches A and B, and a light bulb Y]

Which one of the following logic get can be represented by equivalent switch circuit?

A. [IMAGE: Q40 option A - logic gate symbol labelled NAND]

B. [IMAGE: Q40 option B - logic gate symbol labelled NOR]

C. [IMAGE: Q40 option C - logic gate symbol labelled AND]

D. [IMAGE: Q40 option D - logic gate symbol labelled OR]

FLAG: image not visible
Note: The circuit diagram showing how switches A and B are wired relative to the battery and light bulb Y is not included in the transcription. In standard switch-logic equivalences:
- If switches A and B are connected **in series** with the bulb Y, both switches must be closed for current to reach the bulb ($Y = A \cdot B$), which represents an **AND** gate (**C**).
- If switches A and B are connected **in parallel** in the main path to the bulb Y, closing either switch completes the circuit ($Y = A + B$), which represents an **OR** gate (**D**).
- If switches A and B are wired in series or parallel as a shunt (short-circuit path) across the bulb with a series current-limiting resistor, closing the shunt turns the bulb off, representing **NAND** (**A**) or **NOR** (**B**), respectively.

## Q41

The angular momentum of a rotating object is defined as the product of its

A. moment of inertia and the square of the angular velocity.

B. mass and the angular velocity.

C. mass and one-half of the square of the angular velocity.

D. moment of inertia and angular velocity.

Answer: D
Just as linear momentum is defined as the product of mass and linear velocity ($\vec{p} = m\vec{v}$), the **angular momentum** $\vec{L}$ of a rigid body rotating about a symmetry axis is defined as the product of its rotational inertia (moment of inertia $I$) and its angular velocity $\vec{\omega}$:
$$\vec{L} = I\vec{\omega}$$
(Note that $\frac{1}{2}I\omega^2$ is rotational kinetic energy, analogous to $\frac{1}{2}mv^2$.)

## Q42

What do you call the sound wave that is heard after reflection from a hard surface?

A. Echo

B. Loudness

C. Pitch

D. Timber

Answer: A
An **echo** is a distinct repetition of a sound produced when sound waves bounce (reflect) off a distant hard surface (such as a cliff, wall, or building) and return to the listener after the original sound has ceased. (For the human ear to perceive a reflected sound as a separate echo rather than reverberation, the reflected wave must arrive at least $0.1\ \text{s}$ after the direct sound.) Loudness, pitch, and timbre (spelled "timber" in option D) are perceptual qualities of sound corresponding to intensity/amplitude, frequency, and harmonic waveform, respectively.

## Q43

Which one of the following waves is identified as longitudinal wave?

A. Sound wave

B. Deep water wave

C. S-wave of Earthquake

D. Wave on a vibrating string

Answer: A
In a **longitudinal wave**, the particles of the medium oscillate back and forth parallel to the direction of wave propagation, creating alternating regions of compression and rarefaction. **Sound waves** in fluids (such as air or water) and solids are longitudinal waves. By contrast, earthquake S-waves (secondary/shear waves) and waves on a vibrating string are transverse waves, and deep-water surface waves combine transverse and longitudinal motions so that water particles move in vertical circles.

## Q44

Which of the following statements is correct about the components of the velocity of a ball projected up at an angle of $\theta$ with the horizontal? Neglecting the air resistance,

A. the vertical component of velocity increases while the horizontal component of velocity decreases.

B. the vertical component of the velocity remains constant throughout its journey.

C. the horizontal velocity of the ball is equal to zero at the maximum height.

D. the horizontal component of the velocity remains constant throughout its journey.

Answer: D
In ideal projectile motion (neglecting air resistance), the only force acting on the ball after launch is gravity, which acts vertically downward ($\vec{a} = (0, -g)$). Because there is no horizontal force ($a_x = 0$), the **horizontal component of velocity** remains constant throughout the entire flight:
$$v_x(t) = v_0\cos\theta = \text{constant}$$
Meanwhile, the vertical component of velocity $v_y(t) = v_0\sin\theta - gt$ decreases on the way up, momentarily becomes zero at the maximum height, and becomes increasingly negative on the way down.

## Q45

Which one of the following statements is correct about the electric field due to a charged spherical solid conductor?

A. It is non-zero constant outside the sphere.

B. It is zero inside the sphere.

C. It is parallel to the surface of the sphere.

D. It is non-zero constant inside the sphere.

Answer: B
In electrostatic equilibrium, all excess electric charge placed on a solid conductor resides entirely on its **outer surface**. Because no free charges are moving inside the conducting material, the **electric field everywhere inside the solid conductor is identically zero** ($\vec{E}_{\text{inside}} = \vec{0}$). Outside the sphere ($r \geq R$), the electric field is perpendicular (radial) to the surface and decreases with distance according to $E(r) = \frac{kQ}{r^2}$ rather than remaining constant.

## Q46

A metal wire made of coefficient of linear expansion $\alpha$ is heated so that its temperature is changed by $\Delta T$. If the length of the wire before heating is $L_o$, which one of the following expressions is correct for the final length of the wire after heating?

A. $\frac{L_o}{1+\alpha\Delta T}$

B. $L_o\alpha\Delta T$

C. $\frac{L_o}{1-\alpha\Delta T}$

D. $L_o(1+\alpha\Delta T)$

Answer: D
When a solid rod or wire of initial length $L_o$ and coefficient of linear thermal expansion $\alpha$ undergoes a temperature change $\Delta T$, the change in its length is proportional to both $L_o$ and $\Delta T$:
$$\Delta L = L - L_o = L_o\alpha\Delta T$$
Adding the initial length $L_o$ to the expansion $\Delta L$ gives the final length $L$:
$$L = L_o + \Delta L = L_o + L_o\alpha\Delta T = L_o(1 + \alpha\Delta T)$$
(Option B gives the change in length $\Delta L$, not the final length $L$.)

## Q47

What amount of heat energy is required to completely melt 200g of ice at $0\ ^\circ\text{C}$? (Take specific latent heat of melting for ice, $L_f = 3.3\times10^5$ J/kg)

A. $6.60\times10^4$ J

B. $1.65\times10^7$ J

C. $1.65\times10^3$ J

D. Zero

Answer: A
Because the ice is already at its melting point ($0^\circ\text{C}$), the heat energy required to melt it completely into liquid water at $0^\circ\text{C}$ is given by the latent heat equation:
$$Q = mL_f$$
Converting the mass from grams to kilograms ($m = 200\ \text{g} = 0.200\ \text{kg}$) and substituting $L_f = 3.3 \times 10^5\ \text{J/kg}$:
$$Q = (0.200\ \text{kg})\left(3.3 \times 10^5\ \text{J/kg}\right) = 6.60 \times 10^4\ \text{J}$$

## Q48

The orbital speed of a satellite at a height of 780 km from the surface of the earth is 7,465 m/s. what is the period of the satellite?

A. $6.04\times10^3\ s$

B. $6.04\times10^2\ s$

C. $6.60\times10^2\ s$

D. $6.60\times10^3\ s$

Answer: A
1. **Determine the orbital radius $r$:** The orbital radius is measured from the center of the Earth, so $r = R_E + h$, where the standard radius of the Earth is $R_E = 6.4 \times 10^6\ \text{m} = 6400\ \text{km}$ and the altitude is $h = 780\ \text{km} = 0.78 \times 10^6\ \text{m}$:
   $$r = 6.4 \times 10^6\ \text{m} + 0.78 \times 10^6\ \text{m} = 7.18 \times 10^6\ \text{m}$$
2. **Calculate the orbital period $T$:** The period is the circumference of the circular orbit divided by the orbital speed $v = 7465\ \text{m/s}$:
   $$T = \frac{2\pi r}{v} = \frac{2 \times 3.14 \times 7.18 \times 10^6\ \text{m}}{7465\ \text{m/s}} = \frac{4.509 \times 10^7}{7465}\ \text{s} \approx 6.04 \times 10^3\ \text{s}$$

## Q49

The charge of 20.0 $\mu$C is stored on the capacitor when a potential difference between its two parallel plates is 200.0 V, what is the capacitance of the capacitor?

A. 10.0 $\mu$F

B. 1.0 $\mu$F

C. 4.0 mF

D. 0.1 $\mu$F

Answer: D
The capacitance $C$ of a capacitor is defined as the ratio of the magnitude of charge $Q$ on either plate to the potential difference $V$ between the plates:
$$C = \frac{Q}{V} = \frac{20.0\ \mu\text{C}}{200.0\ \text{V}} = 0.1\ \mu\text{F}$$

## Q50

An air filled parallel plate capacitor is connected to a potential difference v to store electric charge. If the area of the plates is A and the separation between the plates is d, then the electrical energy stored on the capacitor is

A. $\frac{\epsilon_0 A V^2}{d}$.

B. $\frac{1}{2}\frac{\epsilon_0 d V^2}{A}$.

C. $\frac{1}{2}\frac{\epsilon_0 A V^2}{d}$.

D. $\frac{\epsilon_0 d V^2}{A}$.

Answer: C
The capacitance of an air-filled parallel-plate capacitor with plate area $A$ and plate separation $d$ is
$$C = \frac{\epsilon_0 A}{d}$$
When connected across a potential difference $V$, the electrostatic potential energy stored in the capacitor is
$$U = \frac{1}{2}CV^2 = \frac{1}{2}\frac{\epsilon_0 A V^2}{d}$$

## Q51

Which one of the following is correct about the four basic forces in nature?

A. Electromagnetic force is the weakest of all the forces in nature.

B. Gravitational force is attractive force that acts on the scale of the atomic nucleus.

C. Strong nuclear force is short-range force that holds protons and neutrons together inside a nucleus.

D. Weak nuclear force keeps the electrons in their orbit around a nucleus.

Answer: C
The four fundamental forces of nature have distinct strengths, ranges, and roles:
- **Strong nuclear force (C):** The strongest of the four fundamental forces; it acts over an extremely short range ($\sim 10^{-15}\ \text{m}$) to bind quarks into nucleons and hold protons and neutrons together inside atomic nuclei against electrostatic repulsion.
- **Why A and B are wrong:** The **gravitational force** is by far the weakest of the four forces (completely negligible on the nuclear scale), though its infinite range and purely attractive nature make it dominant on astronomical scales.
- **Why D is wrong:** The **electromagnetic force** (not the weak nuclear force) binds negatively charged electrons in orbitals around the positively charged atomic nucleus; the weak nuclear force mediates beta decay and neutrino interactions.

## Q52

Which of the following is correct about impulse?

A. The direction of the impulse is in the same direction to change in the momentum of the object.

B. During momentum change final momentum of an object is along the impulse on the object.

C. Impulse due to a force exerted for a short time is equal to impulse due to the same force exerted for a long time.

D. The impulse is smaller than change of momentum which caused by the applied force.

Answer: A
By the **impulse–momentum theorem**, the net impulse $\vec{J}$ delivered to an object over a time interval $\Delta t$ is equal in both magnitude and direction to the change in the object's linear momentum $\Delta\vec{p}$:
$$\vec{J} = \vec{F}_{\text{avg}}\Delta t = \Delta\vec{p} = \vec{p}_f - \vec{p}_i$$
Because $\vec{J} = \Delta\vec{p}$, the direction of the impulse is always identical to the direction of the **change** in momentum (option A), not necessarily the direction of the final momentum $\vec{p}_f$ alone (option B). For a constant force, a longer duration $\Delta t$ produces a proportionally larger impulse (contradicting C), and the impulse equals—rather than being smaller than—the change in momentum (contradicting D).

## Q53

A person walked 10 m in a direction $53^\circ$ North of East, 10 m North, and finally 20 m in a direction $37^\circ$ North of West. The magnitude of the person's displacement is

A. 30.0 m.

B. 31.6 m.

C. 40.0 m.

D. 20.0 m.

Answer: B
Taking East as the positive $x$-axis and North as the positive $y$-axis (using $\cos 53^\circ = \sin 37^\circ = 0.6$ and $\sin 53^\circ = \cos 37^\circ = 0.8$), resolve each displacement into components:
1. **First displacement** ($\vec{d}_1 = 10\ \text{m}$ at $53^\circ$ N of E):
   $$d_{1x} = 10\cos 53^\circ = 10(0.6) = +6.0\ \text{m}, \quad d_{1y} = 10\sin 53^\circ = 10(0.8) = +8.0\ \text{m}$$
2. **Second displacement** ($\vec{d}_2 = 10\ \text{m}$ due North):
   $$d_{2x} = 0\ \text{m}, \quad d_{2y} = +10.0\ \text{m}$$
3. **Third displacement** ($\vec{d}_3 = 20\ \text{m}$ at $37^\circ$ N of W):
   $$d_{3x} = -20\cos 37^\circ = -20(0.8) = -16.0\ \text{m}, \quad d_{3y} = 20\sin 37^\circ = 20(0.6) = +12.0\ \text{m}$$

Summing the components gives the resultant displacement $\vec{R}$:
$$R_x = 6.0 + 0 - 16.0 = -10.0\ \text{m}$$
$$R_y = 8.0 + 10.0 + 12.0 = +30.0\ \text{m}$$
The magnitude of the resultant displacement is
$$R = \sqrt{R_x^2 + R_y^2} = \sqrt{(-10.0\ \text{m})^2 + (30.0\ \text{m})^2} = \sqrt{100 + 900}\ \text{m} = \sqrt{1000}\ \text{m} \approx 31.6\ \text{m}$$

## Q54

Which of the following pair of vectors is collinear?

A. $\vec{C}=\hat{i}+\hat{j}$ and $\vec{D}=\hat{i}-\hat{j}$

B. $\vec{A}=2\hat{i}+3\hat{j}$ and $\vec{B}=-4\hat{i}+6\hat{j}$

C. $\vec{E}=-\hat{i}+\hat{j}$ and $\vec{F}=3\hat{i}-3\hat{j}$

D. $\vec{G}=2\hat{i}+3\hat{j}$ and $\vec{F}=3\hat{i}+2\hat{j}$

Answer: C
Two non-zero vectors $\vec{u}$ and $\vec{v}$ are **collinear** (parallel or antiparallel, lying along the same line) if and only if one is a scalar multiple of the other ($\vec{v} = k\vec{u}$ for some non-zero real scalar $k$).
Checking option C:
$$\vec{F} = 3\hat{i} - 3\hat{j} = -3(-\hat{i} + \hat{j}) = -3\vec{E}$$
Because $\vec{F} = -3\vec{E}$, vectors $\vec{E}$ and $\vec{F}$ are antiparallel and therefore collinear. In none of the other pairs are the ratios of the $\hat{i}$- and $\hat{j}$-components equal.

## Q55

A ball is thrown vertically upward with 12 m/s from the ground. Its speed when the ball is 4.0 m above the ground is

A. 8 m/s.

B. 15 m/s.

C. 10 m/s.

D. 12 m/s.

Answer: A
Using the time-independent vertical motion equation $v^2 = v_0^2 - 2gy$ with initial upward velocity $v_0 = 12\ \text{m/s}$, height $y = 4.0\ \text{m}$, and gravitational acceleration $g = 10\ \text{m/s}^2$:
$$v^2 = (12\ \text{m/s})^2 - 2(10\ \text{m/s}^2)(4.0\ \text{m}) = 144 - 80 = 64\ \text{m}^2/\text{s}^2$$
Taking the square root gives the speed at $y = 4.0\ \text{m}$:
$$v = \sqrt{64}\ \text{m/s} = 8\ \text{m/s}$$

## Q56

An object is projected at angle $\theta$ from the horizontal with initial velocity $v_0$. Which one of the following expressions represents the relationship between maximum height, $h_{max}$, and range of the projectile, R?

A. $R = h_{max}\frac{\tan\theta}{2}$

B. $R = 4h_{max}\tan\theta$

C. $R = \frac{2h_{max}}{\tan\theta}$

D. $R = \frac{4h_{max}}{\tan\theta}$

Answer: D
For a projectile launched over level ground with initial speed $v_0$ at angle $\theta$ above the horizontal, the maximum height and horizontal range are given by
$$h_{\max} = \frac{v_0^2 \sin^2\theta}{2g} \quad \text{and} \quad R = \frac{v_0^2 \sin(2\theta)}{g} = \frac{2v_0^2 \sin\theta \cos\theta}{g}$$
Taking the ratio of $h_{\max}$ to $R$:
$$\frac{h_{\max}}{R} = \frac{\dfrac{v_0^2 \sin^2\theta}{2g}}{\dfrac{2v_0^2 \sin\theta \cos\theta}{g}} = \frac{\sin\theta}{4\cos\theta} = \frac{\tan\theta}{4}$$
Solving for $R$ yields
$$R = \frac{4h_{\max}}{\tan\theta}$$

## Q57

A 0.5 kg block moving with an initial speed of 5.0 m/s slides 2.5 m on a rough horizontal surface before coming to rest. The coefficient of kinetic friction is

A. 0.5.

B. 0.3.

C. 0.1.

D. 0.4.

Answer: A
By the work–energy theorem, the work done by the kinetic friction force $f_k = \mu_k N = \mu_k mg$ over the stopping distance $d = 2.5\ \text{m}$ equals the change in the block's kinetic energy:
$$W_{\text{friction}} = -\mu_k mg d = \Delta K = 0 - \frac{1}{2}mv_0^2$$
Notice that the mass $m = 0.5\ \text{kg}$ cancels out from both sides:
$$\mu_k = \frac{v_0^2}{2gd}$$
Substituting $v_0 = 5.0\ \text{m/s}$, $g = 10\ \text{m/s}^2$, and $d = 2.5\ \text{m}$:
$$\mu_k = \frac{(5.0\ \text{m/s})^2}{2(10\ \text{m/s}^2)(2.5\ \text{m})} = \frac{25}{50} = 0.5$$

## Q58

A 0.2 kg ball is kicked from the ground at 16 m/s in a direction making an angle $\theta$ above the horizontal. Neglecting air resistance, the magnitude of velocity of the ball when it is 3.0 m from the ground is

A. 7 m/s.

B. 2 m/s.

C. 14 m/s.

D. 16 m/s.

Answer: C
When air resistance is neglected, only the conservative gravitational force acts on the ball during flight, so total mechanical energy is conserved between launch ($y_0 = 0$, $v_0 = 16\ \text{m/s}$) and height $y = 3.0\ \text{m}$:
$$\frac{1}{2}mv_0^2 + 0 = \frac{1}{2}mv^2 + mgy$$
Dividing through by $\frac{1}{2}m$ shows that the speed at height $y$ is independent of both the ball's mass $m$ and the launch angle $\theta$:
$$v = \sqrt{v_0^2 - 2gy}$$
Substituting $v_0 = 16\ \text{m/s}$, $g = 10\ \text{m/s}^2$, and $y = 3.0\ \text{m}$:
$$v = \sqrt{(16\ \text{m/s})^2 - 2(10\ \text{m/s}^2)(3.0\ \text{m})} = \sqrt{256 - 60}\ \text{m/s} = \sqrt{196}\ \text{m/s} = 14\ \text{m/s}$$

## Q59

The angular speed of a disk rotating about its axis increases by 2000 rad/s in a time interval of 3.0 s. If the moment of inertia of the disk is $0.6\ \text{kg m}^2$, what is the average torque on the disk?

A. 670 Nm

B. 1200 Nm

C. 6000 Nm

D. 400 Nm

Answer: D
The average torque $\tau_{\text{avg}}$ acting on a rotating rigid body is the product of its moment of inertia $I$ and its average angular acceleration $\alpha_{\text{avg}} = \frac{\Delta\omega}{\Delta t}$:
$$\tau_{\text{avg}} = I\frac{\Delta\omega}{\Delta t}$$
Substituting $I = 0.6\ \text{kg}\cdot\text{m}^2$, $\Delta\omega = 2000\ \text{rad/s}$, and $\Delta t = 3.0\ \text{s}$:
$$\tau_{\text{avg}} = \left(0.6\ \text{kg}\cdot\text{m}^2\right)\left(\frac{2000\ \text{rad/s}}{3.0\ \text{s}}\right) = \frac{1200}{3.0}\ \text{N}\cdot\text{m} = 400\ \text{Nm}$$

## Q60

A small ball of mass m tied to a rope of length l is moving along a vertical circle about a point O as shown in the figure.

[IMAGE: Q60 figure - vertical circle with centre O, points A, B, C, D marked on the circle, and a ball m joined to O by a rope]

If A, B, C, and D are points on the path, then which one of the following is correct about the force exert on the ball at these points?

A. At point C, the radial force and the tension on the rope are in opposite direction.

B. At point D, the radial force is equal to the tension on the rope.

C. At point A, the radial force is in opposite direction to the gravitational force on a ball.

D. At point B, the radial force is equal to the gravitational force on the ball.

FLAG: image not visible
Note: The figure showing the positions of points A, B, C, and D around the vertical circle is not included in the transcription. For a ball of mass $m$ moving on a vertical circle of center $O$, the net radial (centripetal) force $\vec{F}_r$ and the rope tension $\vec{T}$ both always point inward toward $O$, while gravity $\vec{F}_g = m\vec{g}$ always points straight down:
- At the **bottom** of the circle, the inward radial force points straight upward, directly **opposite** to the downward gravitational force ($F_r = T - mg$). If point A is at the bottom of the circle, **C** is correct.
- At the **horizontal midpoint** (3 o'clock or 9 o'clock position), the rope is horizontal while gravity acts vertically (perpendicular to the rope), so the radial component of gravity is zero and the **radial force is equal to the tension on the rope** ($F_r = T$). If point D is at the horizontal position, **B** is correct.
- Option A is impossible at any point on the circle because both the radial (centripetal) force and the rope tension always act radially inward toward $O$.
