# MSSE 642 – Project Assignment 1

## Kali Linux and Metasploitable Install on Mac

Much of the original instructions required some modifications to be used on a Mac. However, with the help of the following tutorials, I have completed the setup and have both technologies working on my machine:

- https://youtu.be/bAaqvvmJCa8?si=vRCkFdTVtJCxfQlu
- https://www.youtube.com/watch?v=E3IJ_d3rAgA

The following screenshots are proof that the two systems are running in a virtual environment. Note, each system runs on a different virtual environment. Kali is running in VMware Fusion and Metasploitable is running in UTM. Metasploitable was the harder of the two to install on a Mac, it took some research to figure out to do this, and by the time this was done I had already installed Kali using VMware Fusion. In hindsight, I might first have tried to also install Kali on UTM which would thus reduce the complexity of the install process.

### Kali Linux Screenshot

![Kali Linux Running](../../img/fargo/fargo_kali_ss.png)

### Metasploitable Screenshot

![Metasploitable Running](../../img/fargo/fargo_metasploitable_ss.png)

### Zsh Terminal Screenshot

![Zsh Terminal](../../img/fargo/fargo_zsh_ss.png)

**Note:** There is no need to install gitbash on Mac, the default terminal is zsh and all shell commands run in this terminal, hence, I have included a screenshot to zsh for posterity only.

## Final Note

The vagrant install is a great idea, and in theory it's a cool way to get practice standing up infrastructure using an infrastructure as code tool. For individual machines with varying hardware and OS models, this is more of a challenge. This install did not work for me, but that does not mean this is not a good idea for a cloud environment or something like that.
