const getCroppedImageUrl = (url: string) => {
  // If the game doesn't have an image, we just return an empty string for now
  if (!url) return ""

  // We find the position of the word "media/" in the URL
  const target = "media/"
  const index = url.indexOf(target) + target.length

  // We slice the URL in half, inject "crop/600/400/", and stitch it back together!
  return url.slice(0, index) + "crop/600/400/" + url.slice(index)
}

export default getCroppedImageUrl
