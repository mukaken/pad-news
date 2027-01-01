---
layout: post
title: "PAD actions: Cryptography, credentials, and environment variables"
date: 2026-12-24 11:54:00 +0900
group: actions
categories: [features]
summary: "Covers 16 actions that encrypt text and files, retrieve passwords securely, and read Power Platform environment variables."
sources:
  - title: "Cryptography actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/cryptography"
  - title: "PGP Cryptography actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/pgp"
  - title: "CyberArk actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/cyberark"
  - title: "Power Automate secret variables actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/powerautomatesecretvariables"
  - title: "Power Automate environment actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/powerautomateenvironment"
  - title: "Create a user mapping credential (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-user-mapping"
  - title: "Create an Azure Key Vault credential (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-azurekeyvault-credential"
  - title: "Power Automate for desktop 2610 release notes (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-platform/released-versions/power-automate-desktop/2610"
---

These groups let you work with passwords and secret data without writing them directly in the flow.

The screenshots show each action's settings dialog just after you open the action in version 2612, in the Japanese version of the app. Select an image to enlarge it.

## Cryptography

{% include plan-line.html plan="free" %}

Encryption supports AES, and hashing supports SHA256, SHA384, and SHA512. To decrypt, you need the same key, encoding, key size, and other settings that you used to encrypt. If you use a salt or an initialization vector, save the values that the action outputs, because you need them to decrypt. A key that you enter directly in the settings dialog works only on that PC. If you open the flow on another PC, enter the key again.

- **Encrypt text with AES**: Encrypts text.
  {% include shot.html file="features/cryptography/01-encrypt-text-with-aes.webp" alt="Settings dialog of the Encrypt text with AES action, in Japanese" w="582" h="417" %}
- **Decrypt text with AES**: Decrypts encrypted text.
  {% include shot.html file="features/cryptography/02-decrypt-text-with-aes.webp" alt="Settings dialog of the Decrypt text with AES action, in Japanese" w="582" h="417" %}
- **Encrypt from file with AES**: Converts the contents of a text file to encrypted text.
  {% include shot.html file="features/cryptography/03-encrypt-from-file-with-aes.webp" alt="Settings dialog of the Encrypt from file with AES action, in Japanese" w="582" h="417" %}
- **Decrypt to file with AES**: Decrypts encrypted text and saves it to a file.
  {% include shot.html file="features/cryptography/04-decrypt-to-file-with-aes.webp" alt="Settings dialog of the Decrypt to file with AES action, in Japanese" w="582" h="512" %}
- **Hash text**: Calculates the hash value of text.
  {% include shot.html file="features/cryptography/05-hash-text.webp" alt="Settings dialog of the Hash text action, in Japanese" w="582" h="393" %}
- **Hash from file**: Calculates the hash value of a file. You can use it to check that the contents haven't changed.
  {% include shot.html file="features/cryptography/06-hash-from-file.webp" alt="Settings dialog of the Hash from file action, in Japanese" w="582" h="393" %}
- **Hash text with key**: Calculates a keyed hash value (HMAC) from text.
  {% include shot.html file="features/cryptography/07-hash-text-with-key.webp" alt="Settings dialog of the Hash text with key action, in Japanese" w="582" h="429" %}
- **Hash from file with key**: Calculates a keyed hash value (HMAC) from a file.
  {% include shot.html file="features/cryptography/08-hash-from-file-with-key.webp" alt="Settings dialog of the Hash from file with key action, in Japanese" w="582" h="429" %}

## PGP Cryptography

{% include plan-line.html plan="free" %}

This group was added in 2607.

- **Encrypt file with PGP**: Encrypts a file with the recipient's public key. The default encryption algorithm is AES-256.
  {% include shot.html file="features/pgp-cryptography/02-encrypt-file-with-pgp.webp" alt="Settings dialog of the Encrypt file with PGP action, in Japanese" w="582" h="535" %}
- **Decrypt file with PGP**: Decrypts an encrypted file with your private key and passphrase.
  {% include shot.html file="features/pgp-cryptography/01-decrypt-file-with-pgp.webp" alt="Settings dialog of the Decrypt file with PGP action, in Japanese" w="582" h="440" %}

## Credentials

{% include plan-line.html plan="paid" text="&quot;Get credential&quot; is paid. &quot;Get password from CyberArk&quot; needs a CyberArk contract, and the official page doesn't state the terms on the PAD side." %}

- **Get credential**: Retrieves the user name and password from a credential created in the Power Automate portal. You can also select a user mapping, which switches the credential depending on the user who runs the flow (2.71 and later). The actual values are stored in CyberArk or Azure Key Vault. They're retrieved only at run time and aren't kept in the logs. You can select only credentials that were created for use in desktop flows. The PC that runs the flow must be registered as a machine, even when you run the flow from the console or the designer.
  {% include shot.html file="features/power-automate-secret-variables/01-get-credential.webp" alt="Settings dialog of the Get credential action, in Japanese" w="582" h="393" %}

- **Get password from CyberArk**: Queries the CyberArk server directly and retrieves a password. It uses the web service of CyberArk's Central Credential Provider. NTLM authentication isn't supported.
  {% include shot.html file="features/cyberark/01-get-password-from-cyberark.webp" alt="Settings dialog of the Get password from CyberArk action, in Japanese" w="582" h="700" %}

## Power Automate environment

{% include plan-line.html plan="unclear" text="The official page doesn't state whether it needs a paid plan." %}

This is a new group, so check which version you need. The action that reads a single variable was added in 2602, the actions that get environment and flow information in 2609, and the action that reads several variables in 2610.

- **Retrieve environment variable**: Reads one Power Platform environment variable.
  {% include shot.html file="features/power-automate-environment/04-get-environment-variable.webp" alt="Settings dialog of the Retrieve environment variable action, in Japanese" w="582" h="393" %}
- **Retrieve environment variables**: Reads several environment variables at once. Its Japanese display name is the same as that of the single-variable action. There's a setting that lets you receive the values that were retrieved even if some of them fail.
  {% include shot.html file="features/power-automate-environment/03-get-environment-variables.webp" alt="Settings dialog of the Retrieve environment variables action, in Japanese" w="582" h="393" %}
- **Get environment metadata**: Gets the ID and name of the current environment.
  {% include shot.html file="features/power-automate-environment/01-get-environment-metadata.webp" alt="Settings dialog of the Get environment metadata action, in Japanese" w="582" h="393" %}
- **Get flow metadata**: Gets the name and ID of the current flow, the name of the subflow that is running, and the run ID. It's useful when you want to include run information in notifications and logs.
  {% include shot.html file="features/power-automate-environment/02-get-flow-metadata.webp" alt="Settings dialog of the Get flow metadata action, in Japanese" w="582" h="425" %}

The actions that handle Windows environment variables are covered in [the System article]({{ '/en/features/pad-actions-system/' | relative_url }}). The names are similar, so be careful not to mix them up.

## Related recipes

- [Sign in to a website without writing the password in the flow]({{ '/en/recipes/web-login/' | relative_url }})

## Related errors

- [Failed to get credential]({{ '/en/errors/credential-get-failed/' | relative_url }})
