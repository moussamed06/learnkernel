# GPU

Thousands of small workers. Great at the same job, many times.

## What it is

A GPU is a chip that does thousands of small calculations at the same time. A CPU has a few quick, clever cores. A GPU has very many simple ones. It was made to colour the pixels of a game, and training AI turned out to be the same kind of work: huge amounts of simple maths.

**Good for:** Games, 3D, video, and training or running AI models. Anything where the same sum is done on a lot of data.

**Not for:** It won’t make a normal website or script faster. If each step has to wait for the one before, the CPU wins.

## How it works

- **The CPU decides.** It runs the program, and hands over a big pile of equal jobs.
- **The data moves.** Numbers are copied into the GPU’s own memory. This is slow, so do it rarely.
- **Everyone does the same thing.** Each small core runs the same few lines, on its own piece of the data.
- **Pixels or numbers come out.** For a game that’s a picture. For AI it’s a grid of numbers for the next step.
- **And again.** Often 60 times a second for a game, and for weeks when training a large model.

## Path

### Ring 3: Paint with it

Project: A moving pattern in the browser

| Stop | Verdict | Why |
|---|---|---|
| [What a shader is](https://thebookofshaders.com/01/) | Learn | A small program that colours one pixel |
| [Your first shader](https://thebookofshaders.com/02/) | Learn | One colour, whole screen |
| [Time and mouse](https://thebookofshaders.com/03/) | Learn | Make it move |
| [Shaping functions](https://thebookofshaders.com/05/) | Learn | Curves and lines from maths |

### Ring 2: Draw something

Project: A triangle, then a turning cube

| Stop | Verdict | Why |
|---|---|---|
| [The first triangle](https://learnopengl.com/Getting-started/Hello-Triangle) | Learn | Everybody starts here |
| [WebGPU](https://webgpufundamentals.org/webgpu/lessons/webgpu-fundamentals.html) | Learn | The modern way, in your browser |
| [The whole pipeline](https://fgiesen.wordpress.com/2011/07/09/a-trip-through-the-graphics-pipeline-2011-index/) | Later | What happens between a triangle and a pixel |

### Ring 1: Calculate with it

Project: Add ten million numbers, on both chips, and time it

| Stop | Verdict | Why |
|---|---|---|
| [Compute shaders](https://webgpufundamentals.org/webgpu/lessons/webgpu-compute-shaders.html) | Learn | Maths without a picture |
| [CuPy](https://docs.cupy.dev/en/stable/user_guide/basic.html) | Learn | NumPy, but on the GPU |
| [Tensors](https://docs.pytorch.org/tutorials/beginner/basics/tensorqs_tutorial.html) | Learn | How PyTorch moves work to the GPU |

### Ring 0: Get close to it

Project: The same sum in CUDA, with notes on what made it faster

| Stop | Verdict | Why |
|---|---|---|
| [CUDA, the easy introduction](https://developer.nvidia.com/blog/even-easier-introduction-cuda/) | Learn | Your first program for a GPU |
| [How it’s organised](https://docs.nvidia.com/cuda/cuda-programming-guide/01-introduction/introduction.html) | Learn | Threads, blocks and memory |
| [Fitting a model in memory](https://huggingface.co/docs/transformers/perf_train_gpu_one) | Learn | The limit you’ll meet first with AI |

## What AI gets wrong

- A GPU isn’t simply “faster”. One of its cores is slower than a CPU core. It wins by numbers ([source](https://docs.nvidia.com/cuda/cuda-programming-guide/01-introduction/introduction.html)).
- Moving data back and forth can cost more than the sum itself. If AI’s code copies inside a loop, ask why ([source](https://docs.pytorch.org/tutorials/beginner/basics/tensorqs_tutorial.html)).

Ask today: Here is a loop from my program. Could a GPU do it? Ask me two questions about it first, then tell me what would get in the way.

## Good to know

- A CPU runs a few tens of threads at the same time. A GPU runs thousands. ([source](https://docs.nvidia.com/cuda/cuda-programming-guide/01-introduction/introduction.html))

## Free courses

- [WebGPU Fundamentals](https://webgpufundamentals.org/). Best start. All you need is a browser
- [The Book of Shaders](https://thebookofshaders.com/). Playful, with examples you can change. Not finished
- [CUDA Programming, freeCodeCamp](https://www.youtube.com/watch?v=86FAWCzIe_4). 12 hours, for people who know some C
- [Learn OpenGL](https://learnopengl.com/). The well-known free course for 3D

## Paid courses


## Books

- [Learn OpenGL, Joey de Vries](https://learnopengl.com/). The site, also as a book. Free

## YouTube

- [How do Graphics Cards Work?  Exploring GPU Architecture](https://www.youtube.com/watch?v=h9Z4oGN89MU), Branch Education. Watch a graphics card come apart
- [How do Video Game Graphics Work?](https://www.youtube.com/watch?v=C8YtdC8mxTU), Branch Education. How a game becomes pixels
- [CPU vs GPU (What's the Difference?) - Computerphile](https://www.youtube.com/watch?v=_cyVDoyI6NE), Computerphile. CPU and GPU, side by side
- [Nvidia CUDA in 100 Seconds](https://www.youtube.com/watch?v=pPStdjuYzSI), Fireship. What CUDA is for
- [CUDA Programming Course – High-Performance Computing with GPUs](https://www.youtube.com/watch?v=86FAWCzIe_4), freeCodeCamp.org. The long course, when you’re ready

## Repositories

| Repository | Why | Stars |
|---|---|---|
| [patriciogonzalezvivo/thebookofshaders](https://github.com/patriciogonzalezvivo/thebookofshaders) | The book, and its examples | 7.1k |
| [JoeyDeVries/LearnOpenGL](https://github.com/JoeyDeVries/LearnOpenGL) | All code from the course | 13k |
| [cupy/cupy](https://github.com/cupy/cupy) | NumPy on the GPU | 12k |
| [webgpu/webgpu-samples](https://github.com/webgpu/webgpu-samples) | Small examples that run in your browser | 2.2k |

## History

| Year | What happened | Source |
|---|---|---|
| 1996 | 3dfx brings fast 3D to home computers | [Wikipedia](https://en.wikipedia.org/wiki/3dfx) |
| 1999 | Nvidia’s GeForce 256 is sold as “the world’s first GPU” | [Wikipedia](https://en.wikipedia.org/wiki/GeForce_256) |
| 2007 | CUDA opens the GPU to all kinds of programs | [Wikipedia](https://en.wikipedia.org/wiki/CUDA) |
| 2012 | AlexNet, trained on two gaming cards, changes AI | [Wikipedia](https://en.wikipedia.org/wiki/AlexNet) |
| 2015 | Google starts using its own AI chip, the TPU | [Wikipedia](https://en.wikipedia.org/wiki/Tensor_Processing_Unit) |
| 2017 | The Transformer appears, and it suits GPUs perfectly | [Wikipedia](https://en.wikipedia.org/wiki/Attention_Is_All_You_Need) |
| 2023 | WebGPU brings modern GPU programming to the browser | [Wikipedia](https://en.wikipedia.org/wiki/WebGPU) |

## Sources

- [CUDA Programming Guide](https://docs.nvidia.com/cuda/cuda-programming-guide/index.html). From the maker of the hardware
- [WebGPU](https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API). Which browsers can do it, and how
- [GPUOpen](https://gpuopen.com/learn/). The same subject, from AMD
