[0;1;32m●[0m docker.service - Docker Application Container Engine
     Loaded: loaded (/lib/systemd/system/docker.service; enabled; vendor preset: enabled)
     Active: [0;1;32mactive (running)[0m since Thu 2026-10-08 14:13:13 UTC; 1min 1s ago
TriggeredBy: [0;1;32m●[0m docker.socket
       Docs: https://docs.docker.com
   Main PID: 349299 (dockerd)
      Tasks: 10
     Memory: 28.1M
        CPU: 440ms
     CGroup: /system.slice/docker.service
             └─349299 /usr/bin/dockerd -H fd:// --containerd=/run/containerd/containerd.sock

Oct 08 14:13:12 power dockerd[349299]: time="2026-10-08T14:13:12.780971824Z" level=info msg="Restoring containers: start."
Oct 08 14:13:12 power dockerd[349299]: time="2026-10-08T14:13:12.810331148Z" level=info msg="Deleting nftables IPv4 rules" error="running nft: /dev/stdin:1:17-30: Error: Could not process rule: No such file or directory\ndelete table ip docker-bridges\n                ^^^^^^^^^^^^^^\n exit status 1"
Oct 08 14:13:12 power dockerd[349299]: time="2026-10-08T14:13:12.826511997Z" level=info msg="Deleting nftables IPv6 rules" error="running nft: /dev/stdin:1:18-31: Error: Could not process rule: No such file or directory\ndelete table ip6 docker-bridges\n                 ^^^^^^^^^^^^^^\n exit status 1"
Oct 08 14:13:13 power dockerd[349299]: time="2026-10-08T14:13:13.058110842Z" level=info msg="Loading containers: done."
Oct 08 14:13:13 power dockerd[349299]: time="2026-10-08T14:13:13.064516212Z" level=info msg="Docker daemon" commit=8af9fe3 containerd-snapshotter=true storage-driver=overlayfs version=29.8.2
Oct 08 14:13:13 power dockerd[349299]: time="2026-10-08T14:13:13.064637638Z" level=info msg="Initializing buildkit"
Oct 08 14:13:13 power dockerd[349299]: time="2026-10-08T14:13:13.190033767Z" level=info msg="Completed buildkit initialization"
Oct 08 14:13:13 power dockerd[349299]: time="2026-10-08T14:13:13.198150852Z" level=info msg="Daemon has completed initialization"
Oct 08 14:13:13 power dockerd[349299]: time="2026-10-08T14:13:13.198220623Z" level=info msg="API listen on /run/docker.sock"
Oct 08 14:13:13 power systemd[1]: Started Docker Application Container Engine.
