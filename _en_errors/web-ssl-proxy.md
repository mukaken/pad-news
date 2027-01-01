---
layout: post
title: "SSL trust and proxy (407) errors"
date: 2026-12-25 16:29:00 +0900
group: web
categories: [errors]
summary: "Two errors that are common on company networks. Treat the certificate check and the proxy settings as separate problems."
messages:
  - "The proxy server in your network requires authentication."
  - "The underlying connection was closed: Could not establish trust relationship for the SSL/TLS secure channel."
  - "407 Proxy Authentication Required"
sources:
  - title: "Could Not Establish Trust Relationship for the SSL or TLS Secure Channel (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/could-not-establish-trust-relationship-ssl-tls-secure-channel"
  - title: "Governance in Power Automate for desktop (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/governance"
  - title: "Configure proxy settings for Power Automate for desktop (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/proxy-settings"
  - title: "Invoke Web Service Proxy Authentication Errors (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/invoke-web-service-proxy-authentication-error"
---

The page opens in a browser, but "Invoke web service" in PAD fails. This often happens on company networks. The fix usually needs an administrator, so write down the exact error message to pass on.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## Error messages

Wording seen on Microsoft's pages or in user posts:

- The proxy server in your network requires authentication.

English text quoted on Microsoft's pages:

- `The underlying connection was closed: Could not establish trust relationship for the SSL/TLS secure channel.`
- `407 Proxy Authentication Required`

## For SSL/TLS errors

1. **The certificate is revoked or can't be checked.** PAD checks whether a certificate is valid. If the certificate revocation list can't be reached from the company network, you can get an error even when the server is genuine. This is more likely when your company uses the stricter check (`CertificateRevocationCheck` is 2). ([Microsoft 1](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/could-not-establish-trust-relationship-ssl-tls-secure-channel), [Microsoft 2](https://learn.microsoft.com/en-us/power-automate/desktop-flows/governance))
2. **Software that inspects network traffic is installed.** Tools such as Fiddler might have installed their own certificate. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/could-not-establish-trust-relationship-ssl-tls-secure-channel)) If you installed the tool yourself, stop it and try again. (our note)
3. **An administrator can change how strict the check is.** The `CertificateRevocationCheck` registry entry sets how much is checked. Lowering it weakens your protection, so don't change it yourself. Talk to your administrator. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/governance), our note)

Turning on "Accept untrusted certificates" sometimes gets the call through, but PAD then connects without checking that the server is genuine. Use it only for specific servers inside your company. (our note)

## For 407 (proxy) errors

1. **PAD doesn't have the proxy settings.** Microsoft's page explains how to configure the proxy for each component of Power Automate for desktop. ([Microsoft](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/proxy-settings))
2. **The proxy rejects the user agent.** By default, "User agent" in "Invoke web service" contains the name of a very old version of Firefox. Some proxies reject it. With your administrator's approval, write down the current value, clear this field, and try again. If you still get 407, restore the value you wrote down and look into the proxy settings. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/invoke-web-service-proxy-authentication-error))

## Related errors

- [Failed to invoke web service]({{ '/en/errors/web-service-failed/' | relative_url }})
- [An error occurred during sign-in]({{ '/en/errors/sign-in-error/' | relative_url }})
- [Failed to download from the web]({{ '/en/errors/web-download-failed/' | relative_url }})

## Related feature articles

- [PAD actions: Browser automation and HTTP]({{ '/en/features/pad-actions-browser-http/' | relative_url }})
- [PAD features: Admin settings, data loss prevention, and ALM]({{ '/en/features/pad-features-admin/' | relative_url }})
