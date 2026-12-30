// 13 lessons covering syllabus 16.1 to 16.8. TeX sits between $ signs.
const T = String.raw;
const LESSONS = [
{ id: 'field-lines', unit: '16.1', name: 'Field lines and magnetic flux',
  aim: 'Define flux and flux density, and sketch the field of a wire and a solenoid.',
  html: T`<p>A <b>magnetic field</b> is the region around a magnet, a moving charge or a current-carrying conductor where a magnetic force can be felt. Its strength is the <b>magnetic flux density</b> $\vec B$, a vector measured in tesla (T).</p>
<h3>Magnetic field lines</h3><p>A field line is an imaginary curve whose tangent at any point gives the direction of $\vec B$ there.</p>
<ul><li>Outside a magnet they run from N to S. <b>Inside, they run from S to N</b>, so every line is a closed loop.</li><li>They never cross. If two crossed, the field would have two directions at one point, which is impossible.</li><li>Closer lines mean a stronger field. Parallel, equally spaced lines mean a uniform field.</li></ul>
[[lines]]
<p>Around a straight wire the lines are concentric circles that spread out as you move away, because $B\propto 1/r$. Inside a long solenoid they are straight, parallel and evenly spaced, so the field is uniform. Outside it looks like the field of a bar magnet.</p>
<h3>Magnetic flux</h3>[[flux]]
<p>The flux $\Phi$ through a surface is the product of its area and the field component normal to it:</p>
$$\Phi = BA\cos\theta$$
<p>Here $\theta$ is the angle between $\vec B$ and the <b>normal</b> to the surface. Flux is a scalar, measured in weber: $1\ \text{Wb}=1\ \text{T m}^2$.</p>
<ul><li>Surface perpendicular to the field: $\theta=0^\circ$, $\Phi=BA$ (maximum).</li><li>Surface parallel to the field: $\theta=90^\circ$, $\Phi=0$.</li></ul>
<h3>Flux density</h3><p>$B=\Phi/A$ is the flux per unit area at right angles to the field. It is also the force per unit length on a wire carrying unit current at right angles to the field, $B=F/Il$. One tesla is the flux density that gives a force of 1 N on 1 m of wire carrying 1 A at right angles to the field.</p>
$$1\ \text{T}=1\ \text{Wb m}^{-2}=1\ \text{N A}^{-1}\text{m}^{-1}=10^4\ \text{gauss},\qquad [B]=[M\,T^{-2}A^{-1}]$$`,
  slip: 'If a question gives the angle between the field and the surface itself, subtract it from 90° before using cos θ.' },

{ id: 'oersted', unit: '16.1', name: "Oersted's experiment and direction rules",
  aim: 'Describe the experiment, its outcome and limits, and find field directions.',
  html: T`<p>In 1820 Hans Christian Oersted placed a wire parallel to a compass needle, along the north-south line, and passed a current through it.</p>
<h3>What he saw</h3><ul><li>With no current, the needle points north. With a current, it deflects.</li><li>Reversing the current reverses the deflection.</li><li>A larger current, or a needle closer to the wire, gives a larger deflection.</li><li>Moving the needle from above the wire to below it reverses the deflection.</li></ul>
<p><b>Conclusion:</b> an electric current produces a magnetic field around it. This linked electricity and magnetism.</p>
<h3>Limitations</h3><ul><li>It is qualitative. It shows that a field exists but gives no formula for its size. That came from Biot and Savart, and from Ampere.</li><li>The Earth's field acts on the needle too, so the needle shows the resultant of the two fields.</li><li>If the wire is placed east-west, the wire's field is along the north-south line. The needle may then show no deflection, although the field is there.</li></ul>
<h3>Rules for direction</h3>[[oersted]]
<ul><li><b>Right-hand thumb rule (straight wire):</b> grip the wire in the right hand with the thumb along the current. The fingers curl in the direction of the field.</li><li><b>Maxwell's corkscrew rule:</b> if a right-handed screw advances along the current, its rotation gives the direction of the field.</li><li><b>Right-hand fist rule (coil or solenoid):</b> curl the fingers along the current. The thumb gives the field along the axis, and points to the N end.</li><li><b>Clock rule (coil face):</b> a face with anticlockwise current is a north pole; with clockwise current it is a south pole.</li></ul>
<p>In diagrams, ⊙ means out of the page (the tip of an arrow) and ⊗ means into the page (its tail).</p>`,
  slip: 'Thumb = current for a straight wire. Thumb = field for a coil or solenoid. The two rules swap roles.' },

{ id: 'moving-charge', unit: '16.2', name: 'Force on a moving charge',
  aim: 'Use F = qvB sin θ, and explain circular and helical paths.', play: 'charge',
  html: T`<p>A charge $q$ moving with velocity $\vec v$ at angle $\theta$ to a field $\vec B$ feels a force that is proportional to $q$, $v$, $B$ and $\sin\theta$. In SI units the constant is 1:</p>
$$F = qvB\sin\theta \qquad\text{or}\qquad \vec F = q\,(\vec v\times\vec B)$$
[[lorentz]]
<ul><li>$\theta=0^\circ$ or $180^\circ$ (moving along the field): $F=0$.</li><li>$\theta=90^\circ$: $F=qvB$, the maximum.</li><li>Charge at rest, or a neutral particle: $F=0$.</li></ul>
<p><b>Direction: Fleming's left-hand rule.</b> Hold the thumb, forefinger and middle finger of the left hand at right angles. Forefinger = field, middle finger = current (motion of <i>positive</i> charge), thumb = force. For an electron, point the middle finger opposite to its motion.</p>
<p>With an electric field present as well, the total or <b>Lorentz force</b> is $\vec F=q\vec E+q(\vec v\times\vec B)$. Many Class 12 books use "Lorentz force" for the magnetic part alone.</p>
<h3>Why the speed does not change</h3><p>The magnetic force is always perpendicular to the velocity, so it does no work. Kinetic energy and speed stay constant; only the direction changes.</p>
<h3>Circular path: $\vec v$ perpendicular to $\vec B$</h3><ol><li>The magnetic force supplies the centripetal force: $qvB=\dfrac{mv^2}{r}$.</li><li>So the radius is $r=\dfrac{mv}{qB}$.</li><li>The period is $T=\dfrac{2\pi r}{v}=\dfrac{2\pi m}{qB}$, and the frequency is $f=\dfrac{qB}{2\pi m}$.</li></ol>
<p>$v$ cancels, so <b>the period does not depend on speed or radius</b>. The cyclotron is built on this. In terms of kinetic energy, $r=\dfrac{\sqrt{2mE_k}}{qB}$, and for a charge accelerated through a p.d. $V$, $E_k=qV$.</p>
<h3>Helical path: $\vec v$ at an angle $\theta$ to $\vec B$</h3><p>Split the velocity. The part $v\cos\theta$ along $\vec B$ feels no force and stays constant. The part $v\sin\theta$ makes a circle. Together they give a helix:</p>
$$r=\frac{mv\sin\theta}{qB},\qquad \text{pitch}=v\cos\theta\times T=\frac{2\pi m v\cos\theta}{qB}$$
<h3>Crossed fields: the velocity selector</h3><p>If $\vec E$, $\vec B$ and $\vec v$ are mutually perpendicular and the two forces oppose, the charge goes straight when $qE=qvB$:</p>$$v=\frac{E}{B}$$<p>This holds for any charge and any mass.</p>`,
  slip: 'For an electron, reverse the direction Fleming\'s rule gives for a positive charge.' },

{ id: 'conductor', unit: '16.2', name: 'Force on a current-carrying conductor',
  aim: 'Derive F = BIl sin θ and use it to balance weights.',
  html: T`<p>A current is a stream of drifting electrons. In a field each electron is pushed sideways, and the pushes add up to a force on the wire.</p>[[conductor]]
<h3>Derivation</h3><ol><li>Take a conductor of length $l$ and cross-section $A$ at angle $\theta$ to $\vec B$, with $n$ free electrons per unit volume drifting at $v_d$.</li><li>Force on one electron: $f=Bev_d\sin\theta$.</li><li>Number of free electrons in the conductor: $N=nAl$.</li><li>Total force: $F=nAl\times Bev_d\sin\theta=B(nAev_d)\,l\sin\theta$.</li><li>Since $I=nAev_d$:</li></ol>
$$F=BIl\sin\theta \qquad\text{or}\qquad \vec F=I(\vec l\times\vec B)$$
<ul><li>Wire along the field ($\theta=0^\circ$ or $180^\circ$): $F=0$, the minimum.</li><li>Wire perpendicular to the field ($\theta=90^\circ$): $F=BIl$, the maximum.</li></ul>
<p>The direction comes from Fleming's left-hand rule, with the middle finger along the conventional current. Reversing either the current or the field reverses the force; reversing both leaves it unchanged.</p>
<h3>Balancing a weight</h3><p>If the magnetic force on a horizontal wire acts upward and equals its weight, the wire supports itself:</p>$$BIl=mg\quad\Rightarrow\quad I=\frac{mg}{Bl}$$
<h3>Measuring a weak field with a wire</h3>[[yoke]]
<p>Stand the magnets and yoke on a top-pan balance and clamp a stiff wire between the poles. Note the balance reading with the current off, then on. By Newton's third law the wire pushes the magnets with an equal and opposite force, so the reading changes by $\Delta m$ and $F=\Delta m\,g$. Then</p>$$B=\frac{\Delta m\,g}{Il}$$<p>where $l$ is the length of wire inside the field. Plotting $F$ against $I$ gives a straight line of slope $Bl$, which is more reliable than one reading.</p>`,
  slip: 'θ is the angle between the wire and the field. Only the length inside the field counts as l.' },

{ id: 'coil', unit: '16.3', name: 'Torque on a rectangular coil',
  aim: 'Derive the torque and avoid the sin/cos confusion.',
  html: T`<p>Take a rectangular coil PQRS with sides $l$ (perpendicular to the field) and breadth $b$, carrying current $I$ in a uniform field $B$. Let its <b>plane</b> make angle $\alpha$ with the field.</p>[[coil]]
<h3>Derivation</h3><ol><li>The two sides of length $l$ are perpendicular to $\vec B$, so each feels a force $F=BIl$. Their currents are opposite, so the forces are equal and opposite, but along different lines. They form a couple.</li><li>The forces on the two sides of breadth $b$ are equal, opposite and along the same line. They cancel and give no torque.</li><li>The perpendicular distance between the forces of the couple is $b\cos\alpha$.</li><li>Torque = force × arm: $\tau=BIl\times b\cos\alpha=BIA\cos\alpha$, since $A=lb$.</li><li>For $N$ turns:</li></ol>$$\tau=NBIA\cos\alpha$$
<h3>Sine or cosine?</h3><p>Both appear in books, because they measure different angles. If $\theta$ is the angle between the field and the <b>normal</b> to the coil, then $\theta=90^\circ-\alpha$ and</p>$$\tau=NBIA\sin\theta$$<p>State which angle you are using and either form is right.</p>
<ul><li>Plane <b>parallel</b> to the field ($\alpha=0$, $\theta=90^\circ$): torque is maximum, $NBIA$.</li><li>Plane <b>perpendicular</b> to the field ($\alpha=90^\circ$, $\theta=0$): torque is zero.</li><li>In a uniform field the net <i>force</i> on the coil is always zero.</li></ul>
<h3>Magnetic moment</h3><p>The coil behaves like a small magnet of moment $M=NIA$ (unit A m²), directed along its normal by the right-hand fist rule. Then $\vec\tau=\vec M\times\vec B$. The work done in turning it from $\theta_1$ to $\theta_2$ is</p>$$W=MB(\cos\theta_1-\cos\theta_2)$$<p>From $0^\circ$ to $180^\circ$ this is $2MB$.</p>`,
  slip: 'Torque is greatest when the plane of the coil lies along the field, not across it.' },

{ id: 'galvanometer', unit: '16.3', name: 'Moving coil galvanometer',
  aim: 'Give the principle, construction, theory and sensitivity.',
  html: T`<p><b>Principle:</b> a current-carrying coil in a magnetic field experiences a torque. The coil turns until this is balanced by the restoring torque of its suspension or spring. The instrument detects and measures small currents.</p>[[galvanometer]]
<h3>Construction</h3><ul><li>A rectangular coil of many turns of fine insulated copper wire on a light non-magnetic frame.</li><li>It hangs from a phosphor-bronze strip, or is pivoted with hair springs. These supply the restoring torque and carry the current.</li><li>A strong permanent magnet with <b>concave poles</b>.</li><li>A <b>soft iron cylinder</b> fixed inside the coil. It makes the field stronger and, with the concave poles, <b>radial</b>.</li><li>A mirror with lamp and scale, or a pointer, to read the deflection.</li></ul>
<h3>Theory</h3><ol><li>In a radial field the plane of the coil is always parallel to the field, so the deflecting torque is $NBIA$ in every position.</li><li>If $k$ is the restoring torque per unit twist and $\phi$ the deflection, the restoring torque is $k\phi$.</li><li>At equilibrium: $NBIA=k\phi$.</li></ol>$$I=\frac{k}{NBA}\,\phi = G\phi$$<p>$G=k/NBA$ is the galvanometer constant. Since $I\propto\phi$, the scale is linear (evenly divided).</p>
<h3>Sensitivity</h3>$$\text{current sensitivity}=\frac{\phi}{I}=\frac{NBA}{k},\qquad \text{voltage sensitivity}=\frac{\phi}{V}=\frac{NBA}{kR}$$
<p>To increase current sensitivity: more turns, stronger field, larger area, or a suspension with smaller $k$. Phosphor bronze is used because its $k$ is small.</p>
<p><b>More turns may not raise voltage sensitivity.</b> Doubling the turns doubles $N$, but it also doubles the coil's resistance $R$, so $N/R$ does not change.</p>
<h3>Uses</h3><p>It detects a current and its direction, as in null-point experiments with a bridge or potentiometer. With a small resistance (shunt) in parallel it becomes an ammeter; with a large resistance in series it becomes a voltmeter:</p>$$S=\frac{I_g R_g}{I-I_g},\qquad R=\frac{V}{I_g}-R_g$$`,
  slip: 'Say why the field is radial: it keeps the torque at NBIA in every position, which makes the scale linear.' },

{ id: 'hall', unit: '16.4', name: 'Hall effect and the Hall probe',
  aim: 'Derive V_H = BI/ntq and explain how a probe measures B.',
  html: T`<p>When a conductor carrying a current is placed in a magnetic field perpendicular to the current, a potential difference appears across it, perpendicular to both the current and the field. This is the <b>Hall effect</b>, and the p.d. is the <b>Hall voltage</b> $V_H$.</p>[[hall]]
<h3>Why it happens</h3><p>The field pushes the drifting carriers towards one face. That face gains their charge and the opposite face is left with the opposite charge. The resulting electric field pushes later carriers back. Very quickly the two forces balance and $V_H$ becomes steady.</p>
<h3>Derivation</h3><p>Let $d$ be the width between the charged faces, $t$ the thickness <b>along the field</b>, $n$ the number of carriers per unit volume and $q$ the charge on each.</p>
<ol><li>Magnetic force on a carrier: $F_m=Bqv_d$.</li><li>Electric force: $F_e=qE=\dfrac{qV_H}{d}$.</li><li>In the steady state they are equal: $\dfrac{qV_H}{d}=Bqv_d$, so $V_H=Bv_dd$.</li><li>The current is $I=nqv_dA$ with $A=d\,t$, so $v_d=\dfrac{I}{nq\,d\,t}$.</li><li>Substitute; $d$ cancels:</li></ol>$$V_H=\frac{BI}{ntq}$$
<h3>Metals and semiconductors</h3><p>$V_H\propto 1/n$. In copper $n$ is about $10^{29}\ \text{m}^{-3}$, so $V_H$ is around a microvolt or less and hard to detect. A semiconductor has far fewer carriers, so its $V_H$ is thousands of times larger. Thin slices (small $t$) also help.</p>
<h3>What it tells you</h3><ul><li><b>Sign of the carriers.</b> For the same current and field, positive and negative carriers are pushed to the <i>same</i> face, so the polarity of $V_H$ shows which kind is moving. It is how we know holes conduct in p-type material.</li><li><b>Carrier density:</b> $n=\dfrac{BI}{V_Htq}$.</li><li><b>Drift velocity:</b> $v_d=\dfrac{V_H}{Bd}$.</li></ul>
<h3>Hall probe</h3><p>A Hall probe is a thin semiconductor slice carrying a constant current. With $I$, $n$, $t$ and $q$ fixed, $V_H\propto B$.</p><ol><li>Calibrate: place it in a known field $B_0$ and note $V_0$.</li><li>Place it in the unknown field with its flat face perpendicular to $\vec B$. Turn it slowly until the reading is greatest.</li><li>Read $V$. Then $B=B_0\dfrac{V}{V_0}$.</li></ol>`,
  slip: 't is the thickness along the magnetic field, not the width between the charged faces.' },

{ id: 'field-moving-charge', unit: '16.5', name: 'Magnetic field of a moving charge',
  aim: 'Get the field of a single charge from the Biot-Savart law.',
  html: T`<p>A charge at rest produces only an electric field. A <b>moving</b> charge also produces a magnetic field. A charge $q$ moving at velocity $\vec v$ (much less than the speed of light) gives, at a point a distance $r$ away,</p>
$$B=\frac{\mu_0}{4\pi}\frac{qv\sin\theta}{r^2}\qquad\text{or}\qquad \vec B=\frac{\mu_0}{4\pi}\frac{q\,(\vec v\times\hat r)}{r^2}$$[[moving]]
<h3>Where it comes from</h3><ol><li>A current element $I\,dl$ contains charge $dq$ that crosses it in time $dt$, so $I\,dl=\dfrac{dq}{dt}dl=dq\,\dfrac{dl}{dt}=dq\,v$.</li><li>So a charge $q$ moving at $v$ acts like a current element $I\,dl=qv$.</li><li>Put this into the Biot-Savart law $dB=\dfrac{\mu_0}{4\pi}\dfrac{I\,dl\sin\theta}{r^2}$ to get the result.</li></ol>
<ul><li>$B=0$ on the line of motion, ahead and behind ($\theta=0^\circ$ or $180^\circ$).</li><li>$B$ is greatest at the side ($\theta=90^\circ$): $B=\dfrac{\mu_0qv}{4\pi r^2}$.</li><li>The field lines are circles around the line of motion. Use the right-hand thumb rule with the thumb along $\vec v$ for a positive charge; reverse it for a negative one.</li></ul>
<h3>A charge moving in a circle</h3><p>A charge going round a circle of radius $r$ in time $T$ is an average current $I=\dfrac{q}{T}=\dfrac{qv}{2\pi r}$. The field at the centre is</p>$$B=\frac{\mu_0I}{2r}=\frac{\mu_0qv}{4\pi r^2}$$<p>The two routes agree.</p>`,
  slip: 'A stationary charge has no magnetic field, and feels no magnetic force either.' },

{ id: 'biot-savart', unit: '16.6', name: 'Biot-Savart law',
  aim: 'State the law in words, symbols and vector form.',
  html: T`<p>The Biot-Savart law gives the small field $dB$ made by a small element $dl$ of a conductor carrying current $I$.</p>[[element]]
<h3>Statement</h3><p>The magnetic flux density $dB$ at a point P due to a current element is</p><ul><li>directly proportional to the current: $dB\propto I$</li><li>directly proportional to the length of the element: $dB\propto dl$</li><li>directly proportional to the sine of the angle between the element and the line joining it to P: $dB\propto\sin\theta$</li><li>inversely proportional to the square of the distance from the element to P: $dB\propto\dfrac1{r^2}$</li></ul>
<p>Combining these, in SI units:</p>$$dB=\frac{\mu_0}{4\pi}\frac{I\,dl\sin\theta}{r^2}\qquad\text{or}\qquad d\vec B=\frac{\mu_0}{4\pi}\frac{I\,(d\vec l\times\hat r)}{r^2}$$
<p>$\mu_0=4\pi\times10^{-7}\ \text{H m}^{-1}$ (same as $\text{T m A}^{-1}$) is the permeability of free space, so $\dfrac{\mu_0}{4\pi}=10^{-7}\ \text{T m A}^{-1}$.</p>
<h3>Direction</h3><p>$d\vec B$ is perpendicular to the plane containing $d\vec l$ and $\vec r$, in the direction of $d\vec l\times\hat r$. The right-hand thumb rule gives the same answer.</p>
<ul><li>On the line of the element itself, $\theta=0^\circ$ and $dB=0$. This is why a straight lead pointing at P adds nothing.</li><li>$dB$ is greatest when $\theta=90^\circ$.</li></ul>
<h3>Compared with Coulomb's law</h3><p>Both follow an inverse square law and both obey superposition. But an electric field comes from a scalar (charge) and points along $r$; a magnetic field comes from a vector ($I\,d\vec l$), is perpendicular to $r$ and depends on $\sin\theta$.</p>
<h3>Compared with Ampere's law</h3><p>Biot-Savart works for any steady current but may need a hard integral. Ampere's law is quick, but gives $B$ easily only when there is enough symmetry: long wire, long solenoid, toroid.</p>`,
  slip: 'For full marks give all four proportionalities, the formula, the meaning of each symbol and a figure.' },

{ id: 'circular-coil', unit: '16.6', name: 'Biot-Savart: circular coil',
  aim: 'Derive the field at the centre and on the axis. This is the most repeated derivation.',
  html: T`<h3>Field at the centre</h3>[[centre]]<ol><li>Take a coil of radius $r$ carrying current $I$. For a small element $dl$, $dB=\dfrac{\mu_0}{4\pi}\dfrac{I\,dl\sin\theta}{r^2}$.</li><li>Every element is perpendicular to the radius, so $\theta=90^\circ$ and $\sin\theta=1$.</li><li>Every element gives $dB$ in the same direction (along the axis), so add them: $B=\displaystyle\int dB=\frac{\mu_0I}{4\pi r^2}\int dl$.</li><li>The total length is $\int dl=2\pi r$, so $B=\dfrac{\mu_0I}{4\pi r^2}\times2\pi r$.</li></ol>$$B=\frac{\mu_0I}{2r},\qquad\text{and for }N\text{ turns}\qquad B=\frac{\mu_0NI}{2r}$$
<p><b>Direction:</b> along the axis, by the right-hand fist rule. For an arc of angle $\theta$ (in radians) at the centre, $B=\dfrac{\mu_0I\theta}{4\pi r}$; a semicircle gives $\dfrac{\mu_0I}{4r}$.</p>
<h3>Field on the axis</h3>[[axis]]<ol><li>Let the coil have radius $a$, and P lie on the axis at distance $x$ from the centre. For an element at the top, the distance to P is $r=\sqrt{a^2+x^2}$ and $\theta=90^\circ$, so $dB=\dfrac{\mu_0}{4\pi}\dfrac{I\,dl}{r^2}$.</li><li>$dB$ is perpendicular to $r$. If $\phi$ is the angle between $r$ and the axis, resolve $dB$ into $dB\sin\phi$ along the axis and $dB\cos\phi$ across it.</li><li>For diametrically opposite elements the components across the axis are equal and opposite, so they cancel. Only $dB\sin\phi$ adds up.</li><li>$B=\displaystyle\int dB\sin\phi=\frac{\mu_0I\sin\phi}{4\pi r^2}\int dl=\frac{\mu_0I\sin\phi}{4\pi r^2}\times2\pi a$.</li><li>From the triangle, $\sin\phi=\dfrac ar$, so $B=\dfrac{\mu_0Ia^2}{2r^3}$.</li><li>Put $r=(a^2+x^2)^{1/2}$, and multiply by $N$ for $N$ turns:</li></ol>$$B=\frac{\mu_0NIa^2}{2\,(a^2+x^2)^{3/2}}$$
<ul><li><b>At the centre</b>, $x=0$: $B=\dfrac{\mu_0NI}{2a}$, the maximum.</li><li><b>Far away</b>, $x\gg a$: $B\approx\dfrac{\mu_0NIa^2}{2x^3}$, so $B\propto\dfrac1{x^3}$, like a bar magnet. With $M=NI\pi a^2$, $B=\dfrac{\mu_0}{4\pi}\dfrac{2M}{x^3}$.</li></ul>[[axisGraph]]`,
  slip: 'In the axis derivation, always say why the cos φ components cancel. That sentence earns a mark.' },

{ id: 'wire-solenoid', unit: '16.6', name: 'Biot-Savart: straight wire and solenoid',
  aim: 'Integrate the law for a straight conductor and a long solenoid.',
  html: T`<h3>Straight conductor</h3>[[straight]]<ol><li>P is at perpendicular distance $a$ from the wire. An element $dl$ at distance $l$ from O is at distance $r$ from P, with $dB=\dfrac{\mu_0}{4\pi}\dfrac{I\,dl\sin\theta}{r^2}$.</li><li>Let $\phi$ be the angle at P between PO and the line to the element. From the triangle, $\sin\theta=\cos\phi$, $\;l=a\tan\phi$, $\;r=\dfrac{a}{\cos\phi}$.</li><li>Differentiate: $dl=a\sec^2\phi\,d\phi$.</li><li>Substitute: $dB=\dfrac{\mu_0I}{4\pi}\cdot\dfrac{a\sec^2\phi\,d\phi\,\cos\phi}{a^2\sec^2\phi}=\dfrac{\mu_0I}{4\pi a}\cos\phi\,d\phi$.</li><li>Every element gives a field in the same direction at P. Integrate from $-\phi_1$ to $\phi_2$, the angles to the two ends:</li></ol>$$B=\frac{\mu_0I}{4\pi a}(\sin\phi_1+\sin\phi_2)$$
<p>For an infinitely long wire, $\phi_1=\phi_2=90^\circ$:</p>$$B=\frac{\mu_0I}{2\pi a}$$
<p>For a point opposite one end of a very long (semi-infinite) wire, $\phi_1=0^\circ$ and $\phi_2=90^\circ$, giving half of this: $B=\dfrac{\mu_0I}{4\pi a}$.</p>
<h3>Long solenoid</h3>[[solenoidBS]]<ol><li>Let the solenoid have radius $a$ and $n$ turns <b>per unit length</b>. A slice of length $dx$ holds $n\,dx$ turns and acts as a coil. At P on the axis, $dB=\dfrac{\mu_0(n\,dx)Ia^2}{2r^3}$.</li><li>If $\beta$ is the angle between the axis and the line from P to the slice, $a=r\sin\beta$ and $dx=\dfrac{r\,d\beta}{\sin\beta}$.</li><li>Substitute: $dB=\dfrac{\mu_0nI}{2}\sin\beta\,d\beta$.</li><li>Integrate from $\beta_1$ to $\beta_2$ (the two ends): $B=\dfrac{\mu_0nI}{2}(\cos\beta_1-\cos\beta_2)$.</li><li>Well inside a very long solenoid, $\beta_1=0$ and $\beta_2=\pi$:</li></ol>$$B=\mu_0nI$$<p>At one end of a long solenoid, $\beta_1=0$ and $\beta_2=90^\circ$, so $B=\dfrac{\mu_0nI}{2}$, half the value in the middle. The field inside does not depend on the radius.</p>`,
  slip: 'n in B = μ₀nI is turns per metre. If you are given total turns N, use n = N / length.' },

{ id: 'ampere', unit: '16.7', name: "Ampere's law and its applications",
  aim: 'State the law and apply it to a wire, a solenoid and a toroid.',
  html: T`<p><b>Statement:</b> the line integral of the magnetic field $\vec B$ around any closed path in free space equals $\mu_0$ times the net current enclosed by the path.</p>$$\oint\vec B\cdot d\vec l=\mu_0I$$
<p>It holds for steady currents and a closed path of any shape. Currents outside the path do not add to the integral. Choose a path along which $B$ is constant and parallel to $d\vec l$, or perpendicular to it, or zero.</p>
<h3>1. Long straight conductor</h3><ol><li>By symmetry the field lines are circles around the wire. Take a circle of radius $r$ centred on it.</li><li>$B$ has the same size everywhere on the circle and is parallel to $d\vec l$, so $\oint\vec B\cdot d\vec l=\oint B\,dl\cos0^\circ=B\times2\pi r$.</li><li>The current enclosed is $I$, so $B\times2\pi r=\mu_0I$.</li></ol>$$B=\frac{\mu_0I}{2\pi r}$$
<h3>2. Long straight solenoid</h3>[[ampSolenoid]]<ol><li>The field inside is uniform and along the axis; outside it is almost zero. Take a rectangle abcd with ab (length $l$) inside, along the field, and cd outside.</li><li>Split the integral: $\oint=\int_{ab}+\int_{bc}+\int_{cd}+\int_{da}$.</li><li>Along ab, $\vec B$ is parallel to $d\vec l$: this gives $Bl$.</li><li>Along bc and da, $\vec B$ is perpendicular to $d\vec l$ (or zero outside): 0. Along cd, $B=0$: 0.</li><li>With $n$ turns per unit length, the path encloses $nl$ turns, so the current enclosed is $nlI$.</li><li>So $Bl=\mu_0nlI$:</li></ol>$$B=\mu_0nI$$
<h3>3. Toroidal solenoid</h3><p>A toroid is a solenoid bent into a ring, so it has no ends.</p>[[toroid]]<ol><li>Take a circle of radius $r$ inside the windings, centred on the toroid. $B$ is constant along it and tangential, so $\oint\vec B\cdot d\vec l=B\times2\pi r$.</li><li>The circle links all $N$ turns, so the current enclosed is $NI$.</li><li>So $B\times2\pi r=\mu_0NI$:</li></ol>$$B=\frac{\mu_0NI}{2\pi r}=\mu_0nI,\qquad n=\frac{N}{2\pi r}$$
<ul><li><b>In the central hole:</b> no current enclosed, $B=0$.</li><li><b>Outside:</b> each turn crosses the area once each way, so the net current is zero and $B=0$.</li><li><b>With an iron core</b> of relative permeability $\mu_r$: $B=\mu_0\mu_rnI$.</li></ul>`,
  slip: 'For the solenoid, write a reason for each of the four sides. Marks go to the reasons, not only the result.' },

{ id: 'parallel-wires', unit: '16.8', name: 'Parallel conductors and the ampere',
  aim: 'Derive the force per unit length, and define one ampere.',
  html: T`<p>Two parallel wires carrying currents exert forces on each other, because each lies in the magnetic field of the other.</p>[[parallel]]
<h3>Derivation (currents in the same direction)</h3><ol><li>Let long wires 1 and 2, a distance $r$ apart, carry $I_1$ and $I_2$.</li><li>Field of wire 1 at wire 2: $B_1=\dfrac{\mu_0I_1}{2\pi r}$. By the right-hand thumb rule it is perpendicular to the plane of the wires (into the page).</li><li>Wire 2 is perpendicular to this field, so the force on a length $l$ of it is $F=B_1I_2l=\dfrac{\mu_0I_1I_2l}{2\pi r}$.</li><li>Fleming's left-hand rule gives its direction: towards wire 1.</li><li>In the same way wire 1 feels an equal force towards wire 2, as Newton's third law requires. So the wires <b>attract</b>.</li></ol>$$\frac Fl=\frac{\mu_0I_1I_2}{2\pi r}$$
<p>If one current is reversed the size is the same but the wires <b>repel</b>. Like currents attract, unlike currents repel: the opposite of charges.</p>
<h3>Definition of one ampere</h3><p>Put $I_1=I_2=1\ \text{A}$ and $r=1\ \text{m}$: $\dfrac Fl=\dfrac{4\pi\times10^{-7}}{2\pi}=2\times10^{-7}\ \text{N m}^{-1}$.</p>
<p><b>One ampere is the steady current which, flowing in each of two straight, parallel conductors of infinite length and negligible cross-section placed 1 m apart in vacuum, produces between them a force of $2\times10^{-7}$ N per metre of length.</b></p>
<p>This is the definition NEB asks for. Since 2019 the SI defines the ampere by fixing the electron's charge instead, but the syllabus still uses this one.</p>
<h3>Results that come up as short questions</h3><ul><li><b>A current-carrying solenoid tends to contract.</b> Neighbouring turns carry current in the same direction, so they attract.</li><li><b>Zero field between two wires.</b> With currents in the same direction the fields between them oppose. They cancel at the midpoint if the currents are equal, and nearer the smaller current if not.</li><li><b>Household a.c. cables do not visibly move.</b> The force is tiny, a few millinewtons per metre, compared with the weight and stiffness of the cable.</li></ul>`,
  slip: 'Leave out "infinite length", "negligible cross-section" or "vacuum" and the definition of the ampere loses marks.' }
];
