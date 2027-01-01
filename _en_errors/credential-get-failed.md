---
layout: post
title: "Failed to get credential"
date: 2026-12-25 17:10:00 +0900
group: run
categories: [errors]
summary: "Errors from the Get credential action. Check permissions, machine registration, and whether two kinds of PAD have different versions."
messages:
  - "Failed to get credential"
  - "Credential timed out"
  - "This credential doesn't exist, or the user doesn't have permission to retrieve it."
  - "This machine isn't registered. To retrieve a credential, the machine must be registered on this device."
  - "The request to retrieve the credential timed out."
  - "The version of Power Automate for desktop is different from the version of the Power Automate machine runtime app. To resolve this issue, make sure that both installed versions are the same."
---

These errors come from the action that retrieves, inside a flow, a user name and password registered on the Power Automate site.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts:

- Failed to get credential

Short names from Microsoft's action reference. The message in the app can be longer and include a name or a path:

- Credential timed out

Our translation of messages in the Japanese app. The English app may word them differently:

- This credential doesn't exist, or the user doesn't have permission to retrieve it.
- This machine isn't registered. To retrieve a credential, the machine must be registered on this device.
- The request to retrieve the credential timed out.
- The version of Power Automate for desktop is different from the version of the Power Automate machine runtime app. To resolve this issue, make sure that both installed versions are the same.

## Possible causes and fixes

1. **You don't have permission to see the credential.** On the credentials page of the site, check whether the credential is shared with the person who runs the flow. The person who created it can use it, but others can't until it's shared with them. (in-app help, our note)
2. **You're looking at a different environment.** Each environment has its own credentials. Check that the credential is in the same environment as the flow. (our note)
3. **The machine isn't registered.** Open "Machine settings" and register the machine in the same environment as the flow. (in-app help)
4. **The request times out.** Increase "Timeout". If you use a secret stored in Azure Key Vault, check the permissions there too. (in-app help, our note)
5. **Both the Store version and the MSI version of PAD are installed.** If the two versions are different, PAD can't get the credential. Make the versions the same, or uninstall one of them. The in-app help recommends keeping only the MSI version if you use credentials. (in-app help)
6. **You don't have the required license.** The credential actions need a trial or premium license. (in-app help)

## Related errors

- [Expression couldn't be evaluated, or division by 0]({{ '/en/errors/expression-failed/' | relative_url }})
- [An error occurred while registering your machine]({{ '/en/errors/machine-registration-failed/' | relative_url }})
- [Credential errors (WindowsIdentityIncorrect)]({{ '/en/errors/credentials-invalid/' | relative_url }})

## Related feature articles

- [PAD actions: Cryptography, credentials, and environment variables]({{ '/en/features/pad-actions-security-environment/' | relative_url }})
- [PAD features: Machines, hosted RPA, credentials, and connections]({{ '/en/features/pad-features-machines/' | relative_url }})
