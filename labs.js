window.LABS = {
  "oscp": [
    {
      "id": "oscp-lab-1",
      "title": "Authorized assessment plan",
      "minutes": 20,
      "environment": "Use an isolated, intentionally vulnerable training VM that you own or are explicitly allowed to assess. Define the permitted target and an evidence collection plan before beginning.",
      "task": "Record target identifiers and scope; identify permitted and prohibited activities; document an escalation and stop procedure.",
      "criteria": "Scope is explicit; the plan limits unrelated data collection; evidence format distinguishes observations from conclusions.",
      "origin": "original self-assessed exercise"
    },
    {
      "id": "oscp-lab-2",
      "title": "Evidence-based lab report",
      "minutes": 25,
      "environment": "Using findings supplied by your own authorized training platform, prepare a short report for two verified issues. Do not test public systems.",
      "task": "For each issue, include affected component, observed evidence, impact, limitations and remediation.",
      "criteria": "Both findings have reproducible evidence; unverified claims are identified; remediation addresses the actual weakness.",
      "origin": "original self-assessed exercise"
    },
    {
      "id": "oscp-lab-3",
      "title": "Remediation verification",
      "minutes": 20,
      "environment": "On a locally controlled training application, compare the documented insecure and corrected configurations supplied by its owner.",
      "task": "Define a non-destructive verification procedure, capture before/after results and document remaining limitations.",
      "criteria": "The verification covers the original weakness; results are supported by evidence; unrelated functionality is checked.",
      "origin": "original self-assessed exercise"
    }
  ],
  "ccie": [
    {
      "id": "ccie-lab-1",
      "title": "Dual-path routing design",
      "minutes": 40,
      "environment": "Use a private network simulator with four routers and two independent transit paths. Assign nonoverlapping subnets and establish dynamic routing between the edge networks.",
      "task": "Configure the topology, verify both edge networks are reachable, then disable one transit link and measure recovery.",
      "criteria": "Both paths work as designed; failure does not cause a persistent loop; convergence and reachability are recorded.",
      "origin": "original self-assessed exercise"
    },
    {
      "id": "ccie-lab-2",
      "title": "VRF isolation",
      "minutes": 30,
      "environment": "In a simulator, create two routing instances with overlapping customer prefixes and distinct uplinks.",
      "task": "Demonstrate independent routing tables and connectivity within each instance; verify cross-instance isolation unless explicitly authorized.",
      "criteria": "Each routing table contains the expected routes; permitted flows work; unauthorized cross-instance traffic fails.",
      "origin": "original self-assessed exercise"
    },
    {
      "id": "ccie-lab-3",
      "title": "Configuration automation",
      "minutes": 30,
      "environment": "Use a simulated network with three managed devices. Prepare a repeatable interface description and routing configuration change.",
      "task": "Capture baseline state, apply the intended configuration, validate operational state, and demonstrate rollback.",
      "criteria": "The change is reproducible; validation covers connectivity and configuration; rollback restores the previous state.",
      "origin": "original self-assessed exercise"
    }
  ],
  "rhce": [
    {
      "id": "rhce-lab-1",
      "title": "Idempotent service role",
      "minutes": 30,
      "environment": "Use two disposable RHEL-compatible VMs and an Ansible controller. Define an inventory and reusable role for a web service.",
      "task": "Install the package, configure a simple page using a template, enable and start the service, and use a handler when configuration changes.",
      "criteria": "Both hosts serve the expected content; service starts after reboot; second playbook run makes no unnecessary changes.",
      "origin": "original self-assessed exercise"
    },
    {
      "id": "rhce-lab-2",
      "title": "Scoped configuration deployment",
      "minutes": 25,
      "environment": "Use three isolated Linux hosts in two inventory groups. Create group-specific settings for a test service.",
      "task": "Use inventory variables and templates; validate syntax before activation; document how secrets would be protected.",
      "criteria": "Settings differ correctly by group; invalid configuration does not replace the working one; sensitive values are not committed.",
      "origin": "original self-assessed exercise"
    },
    {
      "id": "rhce-lab-3",
      "title": "Controlled rollout",
      "minutes": 30,
      "environment": "Use a disposable multi-host lab. Simulate a failed configuration validation on one managed host.",
      "task": "Design a batched deployment and explicit failure handling; show the outcome on unaffected hosts; document recovery.",
      "criteria": "Failed validation is detected; rollout behavior matches the defined policy; the prior working configuration remains recoverable.",
      "origin": "original self-assessed exercise"
    }
  ],
  "rhcsa": [
    {
      "id": "rhcsa-lab-1",
      "title": "Users and shared directory",
      "minutes": 25,
      "environment": "Use a disposable RHEL-compatible VM. Create a group named training and two local users. Prepare a shared project directory.",
      "task": "Configure group ownership and setgid, permit group collaboration, deny access to unrelated local users, and verify as each user.",
      "criteria": "New files inherit the intended group; authorized users can collaborate; an unrelated user cannot access the directory.",
      "origin": "original self-assessed exercise"
    },
    {
      "id": "rhcsa-lab-2",
      "title": "Persistent storage",
      "minutes": 30,
      "environment": "Attach a new empty virtual disk to a disposable VM. Never use a disk containing valuable data.",
      "task": "Create an appropriate partition and filesystem, mount it at /srv/training, and configure persistent mounting by UUID.",
      "criteria": "The filesystem is mounted at the requested path; the mount survives reboot; existing storage remains unchanged.",
      "origin": "original self-assessed exercise"
    },
    {
      "id": "rhcsa-lab-3",
      "title": "Service and troubleshooting",
      "minutes": 25,
      "environment": "On a disposable Linux VM, install a small web service and intentionally configure a harmless invalid service setting.",
      "task": "Use service status and journal evidence to identify the issue; correct it; enable the service at boot and verify local connectivity.",
      "criteria": "The error is identified using evidence; the service is healthy; it starts after reboot; local requests succeed.",
      "origin": "original self-assessed exercise"
    }
  ],
  "cka": [
    {
      "id": "cka-lab-1",
      "title": "Workload recovery",
      "minutes": 25,
      "environment": "Use a local disposable Kubernetes cluster. Create namespace cf-admin with a three-replica Deployment and a ClusterIP Service.",
      "task": "Introduce an incorrect image tag, inspect Pod events, correct the deployment, and verify rollout and endpoints.",
      "criteria": "Three replicas are Ready; service endpoints match selected Pods; the correction is documented.",
      "origin": "original self-assessed exercise"
    },
    {
      "id": "cka-lab-2",
      "title": "Storage and scheduling",
      "minutes": 30,
      "environment": "In a local cluster with a working storage provisioner, create a namespace and PVC for a test application.",
      "task": "Mount the PVC in a Pod, write a harmless marker file, recreate the Pod using the same claim, and verify persistence.",
      "criteria": "PVC is Bound; the Pod mounts it; the marker survives Pod recreation.",
      "origin": "original self-assessed exercise"
    },
    {
      "id": "cka-lab-3",
      "title": "Node maintenance",
      "minutes": 25,
      "environment": "Use a disposable multi-node cluster. Ensure workloads have suitable replica counts and no important data.",
      "task": "Cordon a worker, drain it using appropriate safe options, inspect rescheduling, then return it to service.",
      "criteria": "No new ordinary workload schedules while cordoned; intended replicas recover; the node is schedulable after maintenance.",
      "origin": "original self-assessed exercise"
    }
  ],
  "cks": [
    {
      "id": "cks-lab-1",
      "title": "Least-privilege service account",
      "minutes": 25,
      "environment": "Use a disposable local cluster. Create namespace cf-sec and a dedicated service account for a test workload.",
      "task": "Grant read access to ConfigMaps in that namespace only; verify permitted and prohibited actions with authorization checks.",
      "criteria": "The account can get/list the intended ConfigMaps; it cannot read Secrets or access another namespace through the granted role.",
      "origin": "original self-assessed exercise"
    },
    {
      "id": "cks-lab-2",
      "title": "Restricted workload",
      "minutes": 25,
      "environment": "Use an isolated Kubernetes lab namespace with appropriate Pod Security Admission support.",
      "task": "Create a non-root workload with no privilege escalation, dropped capabilities and a read-only root filesystem where compatible; verify admission and behavior.",
      "criteria": "The workload runs with the intended security context; a deliberately noncompliant test workload is rejected by the configured policy.",
      "origin": "original self-assessed exercise"
    },
    {
      "id": "cks-lab-3",
      "title": "Network isolation",
      "minutes": 30,
      "environment": "Use a disposable cluster with a CNI supporting NetworkPolicy. Deploy a test frontend and backend in a namespace.",
      "task": "Apply a default-deny ingress policy and permit only the required labeled frontend to reach the backend's test port.",
      "criteria": "Approved traffic succeeds; an unrelated test Pod cannot reach the backend; required traffic remains functional.",
      "origin": "original self-assessed exercise"
    }
  ],
  "ckad": [
    {
      "id": "ckad-lab-1",
      "title": "Application deployment",
      "minutes": 25,
      "environment": "Use a disposable cluster. Create namespace cf-app and a two-replica web Deployment.",
      "task": "Expose it through a ClusterIP Service, configure a readiness probe, and confirm service access from a test Pod.",
      "criteria": "Both replicas become Ready; selectors match; the test request succeeds.",
      "origin": "original self-assessed exercise"
    },
    {
      "id": "ckad-lab-2",
      "title": "Configuration and health",
      "minutes": 25,
      "environment": "Use a local cluster with a test container that reads environment variables and exposes a health endpoint.",
      "task": "Supply configuration through a ConfigMap, set resource requests and limits, and configure suitable startup/readiness probes.",
      "criteria": "The application receives the intended configuration; health status is correct; resource settings are visible in the Pod specification.",
      "origin": "original self-assessed exercise"
    },
    {
      "id": "ckad-lab-3",
      "title": "Batch workload",
      "minutes": 20,
      "environment": "In a disposable namespace, create a Job that writes a harmless completion message and a CronJob using a safe test schedule.",
      "task": "Verify Job completion and inspect logs; observe one scheduled execution, then suspend or remove the CronJob.",
      "criteria": "The Job succeeds; logs show expected output; scheduled execution occurs; no unnecessary recurring workload remains.",
      "origin": "original self-assessed exercise"
    }
  ]
};
