---
layout: post
title: "PAD actions: Active Directory, AWS, and Azure"
date: 2026-12-24 11:56:00 +0900
group: actions
categories: [features]
summary: "Covers 50 actions for administrators that manage internal users and work with virtual machines and disks in AWS and Azure."
sources:
  - title: "Active Directory actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/activedirectory"
  - title: "AWS actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/aws"
  - title: "Azure actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/azure"
---

These groups automate the work of IT departments. With all of them, you create a connection or a session first and close it at the end.

The screenshots show each action's settings dialog just after you open the action in version 2612, in the Japanese version of the app. Select an image to enlarge it.

## Active Directory

Creating groups and users requires running as an administrator.

- **Connect to server**: Connects to a server using the LDAP path you specify.
  {% include shot.html file="features/active-directory/01-connect-to-server.webp" alt="Settings dialog of the Connect to server action, in Japanese" w="582" h="393" %}
- **Close connection**: Closes the connection.
  {% include shot.html file="features/active-directory/02-close-connection.webp" alt="Settings dialog of the Close connection action, in Japanese" w="620" h="295" %}
- **Create group**: Creates a group.
  {% include shot.html file="features/active-directory-group/01-create-group.webp" alt="Settings dialog of the Create group action, in Japanese" w="582" h="487" %}
- **Get group info**: Gets information about a group.
  {% include shot.html file="features/active-directory-group/02-get-group-info.webp" alt="Settings dialog of the Get group info action, in Japanese" w="582" h="393" %}
- **Get group members**: Gets a list of the members in a group.
  {% include shot.html file="features/active-directory-group/03-get-group-members.webp" alt="Settings dialog of the Get group members action, in Japanese" w="582" h="393" %}
- **Modify group**: Renames or deletes a group, and adds or removes users.
  {% include shot.html file="features/active-directory-group/04-modify-group.webp" alt="Settings dialog of the Modify group action, in Japanese" w="582" h="393" %}
- **Create object**: Creates a computer or an organizational unit (OU).
  {% include shot.html file="features/active-directory-object/01-create-object.webp" alt="Settings dialog of the Create object action, in Japanese" w="582" h="393" %}
- **Delete object**: Deletes an object.
  {% include shot.html file="features/active-directory-object/02-delete-object.webp" alt="Settings dialog of the Delete object action, in Japanese" w="582" h="393" %}
- **Move object**: Moves an object to another location.
  {% include shot.html file="features/active-directory-object/03-move-object.webp" alt="Settings dialog of the Move object action, in Japanese" w="582" h="393" %}
- **Rename object**: Renames an object.
  {% include shot.html file="features/active-directory-object/04-rename-object.webp" alt="Settings dialog of the Rename object action, in Japanese" w="582" h="393" %}
- **Create user**: Creates a user.
  {% include shot.html file="features/active-directory-user/01-create-user.webp" alt="Settings dialog of the Create user action, in Japanese" w="582" h="629" %}
- **Get user info**: Gets information about a user.
  {% include shot.html file="features/active-directory-user/02-get-user-info.webp" alt="Settings dialog of the Get user info action, in Japanese" w="582" h="393" %}
- **Modify user**: Enables or disables, renames, or deletes a user, or resets the user's password.
  {% include shot.html file="features/active-directory-user/03-modify-user.webp" alt="Settings dialog of the Modify user action, in Japanese" w="582" h="393" %}
- **Unlock user**: Unlocks a locked user.
  {% include shot.html file="features/active-directory-user/04-unlock-user.webp" alt="Settings dialog of the Unlock user action, in Japanese" w="582" h="393" %}
- **Update user info**: Updates information such as the user's name, job title, company, and phone number.
  {% include shot.html file="features/active-directory-user/05-update-user-info.webp" alt="Settings dialog of the Update user info action, in Japanese" w="582" h="821" %}

## AWS

These actions work with EC2 virtual machines and EBS disks. You need an AWS account, and either access keys or a credentials file.

- **Create EC2 session**: Connects to AWS.
  {% include shot.html file="features/aws-ec2/01-create-ec2-session.webp" alt="Settings dialog of the Create EC2 session action, in Japanese" w="582" h="393" %}
- **End EC2 session**: Ends the session.
  {% include shot.html file="features/aws-ec2/02-end-ec2-session.webp" alt="Settings dialog of the End EC2 session action, in Japanese" w="620" h="295" %}
- **Start EC2 instance**: Starts an instance.
  {% include shot.html file="features/aws-ec2-instances/01-start-ec2-instance.webp" alt="Settings dialog of the Start EC2 instance action, in Japanese" w="582" h="393" %}
- **Stop EC2 instance**: Stops an instance. You can also choose to force the stop or to hibernate. A forced stop gives the instance no chance to save data that hasn't been written yet. Hibernation works only for instances that had it enabled at launch, and if it fails, the instance shuts down normally.
  {% include shot.html file="features/aws-ec2-instances/02-stop-ec2-instance.webp" alt="Settings dialog of the Stop EC2 instance action, in Japanese" w="582" h="429" %}
- **Reboot EC2 instance**: Reboots an instance.
  {% include shot.html file="features/aws-ec2-instances/03-reboot-ec2-instance.webp" alt="Settings dialog of the Reboot EC2 instance action, in Japanese" w="582" h="393" %}
- **Get available EC2 instances**: Gets a list of instances with their basic information.
  {% include shot.html file="features/aws-ec2-instances/04-get-available-ec2-instances.webp" alt="Settings dialog of the Get available EC2 instances action, in Japanese" w="582" h="393" %}
- **Describe instances**: Gets detailed information about instances.
  {% include shot.html file="features/aws-ec2-instances/05-describe-instances.webp" alt="Settings dialog of the Describe instances action, in Japanese" w="582" h="429" %}
- **Create snapshot**: Creates a snapshot of a volume.
  {% include shot.html file="features/aws-ec2-snapshots/01-create-snapshot.webp" alt="Settings dialog of the Create snapshot action, in Japanese" w="582" h="476" %}
- **Describe snapshots**: Gets a list of snapshots and their information.
  {% include shot.html file="features/aws-ec2-snapshots/02-describe-snapshots.webp" alt="Settings dialog of the Describe snapshots action, in Japanese" w="582" h="393" %}
- **Delete snapshot**: Deletes a snapshot.
  {% include shot.html file="features/aws-ec2-snapshots/03-delete-snapshot.webp" alt="Settings dialog of the Delete snapshot action, in Japanese" w="582" h="393" %}
- **Create volume**: Creates a volume, either new or from a snapshot.
  {% include shot.html file="features/aws-ec2-volumes/01-create-volume.webp" alt="Settings dialog of the Create volume action, in Japanese" w="582" h="617" %}
- **Attach volume**: Attaches a volume to an instance.
  {% include shot.html file="features/aws-ec2-volumes/02-attach-volume.webp" alt="Settings dialog of the Attach volume action, in Japanese" w="582" h="393" %}
- **Detach volume**: Detaches a volume from an instance.
  {% include shot.html file="features/aws-ec2-volumes/03-detach-volume.webp" alt="Settings dialog of the Detach volume action, in Japanese" w="582" h="440" %}
- **Describe volumes**: Gets a list of volumes and their information.
  {% include shot.html file="features/aws-ec2-volumes/04-describe-volumes.webp" alt="Settings dialog of the Describe volumes action, in Japanese" w="582" h="393" %}
- **Delete volume**: Deletes a volume.
  {% include shot.html file="features/aws-ec2-volumes/05-delete-volume.webp" alt="Settings dialog of the Delete volume action, in Japanese" w="582" h="393" %}

## Azure

You need an Azure subscription, the ID and secret of an app registered in Microsoft Entra ID, and the tenant ID. If you don't enter a subscription ID, the default subscription is used.

- **Create session**: Connects to Azure.
  {% include shot.html file="features/azure/01-create-session.webp" alt="Settings dialog of the Create session action, in Japanese" w="582" h="429" %}
- **End session**: Ends the session.
  {% include shot.html file="features/azure/03-end-session.webp" alt="Settings dialog of the End session action, in Japanese" w="620" h="295" %}
- **Get subscriptions**: Gets a list of the subscriptions you can use.
  {% include shot.html file="features/azure/02-get-subscriptions.webp" alt="Settings dialog of the Get subscriptions action, in Japanese" w="582" h="393" %}
- **Get resource groups**: Gets a list of resource groups.
  {% include shot.html file="features/azure-resource-groups/01-get-resource-groups.webp" alt="Settings dialog of the Get resource groups action, in Japanese" w="582" h="393" %}
- **Create resource group**: Creates a resource group.
  {% include shot.html file="features/azure-resource-groups/02-create-resource-group.webp" alt="Settings dialog of the Create resource group action, in Japanese" w="582" h="393" %}
- **Delete resource group**: Deletes a resource group, along with the resources in it.
  {% include shot.html file="features/azure-resource-groups/03-delete-resource-group.webp" alt="Settings dialog of the Delete resource group action, in Japanese" w="582" h="393" %}
- **Get virtual machines**: Gets basic information about virtual machines.
  {% include shot.html file="features/azure-virtual-machines/01-get-virtual-machines.webp" alt="Settings dialog of the Get virtual machines action, in Japanese" w="582" h="393" %}
- **Describe virtual machine**: Gets detailed information about a virtual machine.
  {% include shot.html file="features/azure-virtual-machines/02-describe-virtual-machine.webp" alt="Settings dialog of the Describe virtual machine action, in Japanese" w="582" h="393" %}
- **Start virtual machine**: Starts a virtual machine.
  {% include shot.html file="features/azure-virtual-machines/03-start-virtual-machine.webp" alt="Settings dialog of the Start virtual machine action, in Japanese" w="582" h="393" %}
- **Stop virtual machine**: Stops a virtual machine and also releases its allocated resources, such as CPU and memory.
  {% include shot.html file="features/azure-virtual-machines/04-stop-virtual-machine.webp" alt="Settings dialog of the Stop virtual machine action, in Japanese" w="582" h="393" %}
- **Shut down virtual machine**: Shuts down only the virtual machine's operating system. To release the allocated resources, use "Stop virtual machine".
  {% include shot.html file="features/azure-virtual-machines/05-shut-down-virtual-machine.webp" alt="Settings dialog of the Shut down virtual machine action, in Japanese" w="582" h="393" %}
- **Restart virtual machine**: Restarts a virtual machine.
  {% include shot.html file="features/azure-virtual-machines/06-restart-virtual-machine.webp" alt="Settings dialog of the Restart virtual machine action, in Japanese" w="582" h="393" %}
- **Get disks**: Gets a list of managed disks.
  {% include shot.html file="features/azure-virtual-machines-disks/01-get-disks.webp" alt="Settings dialog of the Get disks action, in Japanese" w="582" h="393" %}
- **Create managed disk**: Creates a disk, either new or from a snapshot or storage.
  {% include shot.html file="features/azure-virtual-machines-disks/04-create-managed-disk.webp" alt="Settings dialog of the Create managed disk action, in Japanese" w="582" h="664" %}
- **Attach disk**: Attaches a disk to a virtual machine.
  {% include shot.html file="features/azure-virtual-machines-disks/02-attach-disk.webp" alt="Settings dialog of the Attach disk action, in Japanese" w="582" h="487" %}
- **Detach disk**: Detaches a disk from a virtual machine.
  {% include shot.html file="features/azure-virtual-machines-disks/03-detach-disk.webp" alt="Settings dialog of the Detach disk action, in Japanese" w="582" h="393" %}
- **Delete disk**: Deletes a disk. The action fails if the disk is attached to a virtual machine.
  {% include shot.html file="features/azure-virtual-machines-disks/05-delete-disk.webp" alt="Settings dialog of the Delete disk action, in Japanese" w="582" h="393" %}
- **Get snapshots**: Gets a list of snapshots.
  {% include shot.html file="features/azure-virtual-machines-snapshots/01-get-snapshots.webp" alt="Settings dialog of the Get snapshots action, in Japanese" w="582" h="393" %}
- **Create snapshot**: Creates a snapshot of a disk.
  {% include shot.html file="features/azure-virtual-machines-snapshots/02-create-snapshot.webp" alt="Settings dialog of the Create snapshot action, in Japanese" w="582" h="570" %}
- **Delete snapshot**: Deletes a snapshot.
  {% include shot.html file="features/azure-virtual-machines-snapshots/03-delete-snapshot.webp" alt="Settings dialog of the Delete snapshot action, in Japanese" w="582" h="393" %}
