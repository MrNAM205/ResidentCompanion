let internetAllowed = false;

export function allowInternet() {
  internetAllowed = true;
}

export function denyInternet() {
  internetAllowed = false;
}

export function isInternetAllowed() {
  return internetAllowed;
}
