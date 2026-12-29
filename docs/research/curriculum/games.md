# Games: everything to learn

The full list for the [Games page](../fields/games.md), from the outside in. Start at ring 3.

Last checked: 2026-12-29

**Learn** now. **Later** means it can wait until something needs it. These are LearnKernel opinions.

## Ring 3: finish something small

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| An engine | Learn | Pick one and stay | Godot; Unity 3D; Unreal Engine; native, with no engine |
| A language | Learn | The engine decides | GDScript for Godot; C# for Unity; C/C++ for Unreal; Rust; Python |
| Everyday maths | Learn | Moving and aiming | vector; matrix; geometry; linear transformation; linear algebra |

## Ring 2: make it move

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Game mathematics | Learn | Turning, following and looking | affine space; affine transformation; orientation; Euler angle; quaternion; projection: perspective, orthogonal; curve; spline: Bezier, Hermite, Catmull-Rom |
| Dynamics | Later | The engine does it. Learn it when it feels wrong | center of mass; moment of inertia; acceleration; force; friction; restitution (bounce); joints; linear velocity; angular velocity; buoyancy |
| Simple collision | Learn | Did these two touch | collision detection; bounding volume; AABB; OBB; intersection |

## Ring 1: make it think and look good

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Game AI: decisions | Learn | Simple rules look clever | decision making; state machine; behavior tree; decision tree; goal oriented behavior; fuzzy logic; Markov system; movement |
| Game AI: board games | Later | Looking a few moves ahead | minimax; AB pruning; MCTS |
| Colour and light | Learn | What makes a scene readable | color; visual perception; tone reproduction; light source: directional, point, spot, infinite; lighting and shadow |
| Shaders | Later | Small programs for the graphics card | shader; HLSL; GLSL; SPIR-V |
| Textures and mapping | Later | Detail without more shapes | texture; diffuse; specular; bump; parallax; horizon; light; shadow; reflection |
| Animation | Later | Bringing characters to life | computer animation |

## Ring 0: go deeper

| Part | Verdict | Why | Topics |
| --- | --- | --- | --- |
| Physics engine | Later | If you want to build one | broad phase: spatial partitioning, sort and sweep, BVH, DBVT; narrow phase: SAT, GJK, EPA, CCD; convex; concave; convexity; convex hull; convex decomposition |
| Graphics pipeline | Later | From triangles to pixels | rasterization; sampling; ray tracing; rendering equation; computer graphics |
| Shadows | Later | Harder than they look | shadow map: 2D, cube, cascaded; stencil shadow |
| Visibility | Later | Don't draw what nobody sees | occluder; culling; clipping; fog; frustum; polygon; polyhedron; occlusion |
| Graphics APIs | Later | Pick one if you leave the engine | DirectX; Vulkan; OpenGL; OpenGL ES; Metal; WebGL |
| Advanced rendering | Later | How modern games get their look | physically-based rendering; microsurface scattering; metallicity; conservation of energy; translucency and transparency; real-time ray tracing: DirectX Ray Tracing, Vulkan Ray Tracing, OptiX |
| Game AI: learning | Later | Rare in shipped games, common in research | decision learning; Naive Bayes classifier; decision tree learning; reinforcement learning; deep learning; artificial neural network |
| Server side | Later | When people play together | see the backend curriculum |

## What the roadmap misses

We searched for these ourselves. None of them is on the roadmap we were given.

| Part | Verdict | Why | Topics | Source | Ring |
| --- | --- | --- | --- | --- | --- |
| Game design | Learn | The roadmap teaches the engine, not the fun | core loop; difficulty; level design; prototypes | [gdcvault.com](https://www.gdcvault.com/free) | 2 |
| Playtesting | Learn | Watch someone play. Say nothing | playtests; feedback; cutting features | [vfs.edu](https://vfs.edu/resources/game-development/skills) | 2 |
| Code patterns | Learn | Keeps a game from turning to soup | game loop; component; observer; object pool; ECS | [gameprogrammingpatterns.com](https://gameprogrammingpatterns.com/contents.html) | 1 |
| Input, menus and saves | Learn | Half of any finished game | input; UI; settings; save files | [docs.unity3d.com](https://docs.unity3d.com/Manual/UIToolkits.html) | 1 |
| Sound and art | Learn | Silence feels broken | sound effects; music; sprites; Blender; licences | [docs.unity3d.com](https://docs.unity3d.com/Manual/Audio.html) | 1 |
| Profiling | Later | Find the slow part before you fix it | frame time; draw calls; memory | [docs.unity3d.com](https://docs.unity3d.com/Manual/Profiler.html) | 0 |
| Multiplayer | Later | Much harder than it looks | client and server authority; prediction; lag | [docs.unity3d.com](https://docs.unity3d.com/Packages/com.unity.netcode.gameobjects@latest) | 0 |
| Accessibility | Learn | More people can play | subtitles; remapped controls; colour | [gameaccessibilityguidelines.com](https://gameaccessibilityguidelines.com/basic/) | 0 |
| Publishing | Learn | Finished means other people have it | builds; itch.io; Steam; a store page; Git with large files | [partner.steamgames.com](https://partner.steamgames.com/doc/gettingstarted) | 0 |

## Where the topics come from

Topic names were checked against the [roadmap.sh game-developer roadmap](https://roadmap.sh/game-developer), from a PDF the owner supplied. The order, grouping, verdicts and explanations are ours.
