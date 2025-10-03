# Check if a tag name was provided as an argument
if [ -z "$1" ]; then
    echo "Usage: bun run publish <tag-name>"
    exit 1
fi

TAG_NAME="$1"

if [[ $TAG_NAME != v* ]]; then
    echo "Error: The tag name must start with 'v'."
    exit 1
fi

echo "Removing local tag: $TAG_NAME"
git tag -d "$TAG_NAME" 2>/dev/null || true

echo "Removing remote tag: $TAG_NAME"
git push origin ":$TAG_NAME" 2>/dev/null || true

echo "Re-tagging with new tag: $TAG_NAME"
git tag "$TAG_NAME"
if [ $? -ne 0 ]; then
    echo "Error: Failed to create tag $TAG_NAME"
    exit 1
fi

echo "Pushing new tag to remote: $TAG_NAME"
git push origin "$TAG_NAME"
if [ $? -ne 0 ]; then
    echo "Error: Failed to push tag $TAG_NAME to origin"
    exit 1
fi

echo "Tag management complete for $TAG_NAME."
