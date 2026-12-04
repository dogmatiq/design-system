# The source of the components. The shared makefiles look in "src" by default.
JS_SOURCE_FILES += $(shell PATH="$(PATH)" git-find components logos)

-include .makefiles/Makefile
-include .makefiles/pkg/js/v1/Makefile
-include .makefiles/pkg/js/v1/with-pnpm.mk
-include .makefiles/pkg/js/v1/with-tsc.mk
-include .makefiles/pkg/js/v1/with-publint.mk
-include .makefiles/pkg/vscode/v1/Makefile
-include .makefiles/pkg/changelog/v2/Makefile
-include .makefiles/pkg/apm/v1/Makefile

.makefiles/%:
	@curl -sfL https://makefiles.dev/v1 | bash /dev/stdin "$@"

################################################################################

# storybook --- Run the Storybook, which documents the components, at
# http://localhost:6006.
.PHONY: storybook
storybook: artifacts/link-dependencies.touch
	$(JS_EXEC) storybook dev --port 6006

# The files that the Storybook build reads, besides the source of the components.
_STORYBOOK_FILES = $(shell PATH="$(PATH)" git-find .storybook theme)

# Make expands a rule's prerequisites as soon as it reads the rule, which is
# before the first run has installed the shared makefiles that put "git-find"
# on the PATH. The "$$" below makes Make expand them after it has read every
# makefile, so that "git-find" is there to run.
.SECONDEXPANSION:

# artifacts/storybook --- Build the Storybook as a static site.
artifacts/storybook: artifacts/link-dependencies.touch $$(JS_SOURCE_FILES) $$(_STORYBOOK_FILES)
	@rm -rf "$@"
	$(JS_EXEC) storybook build --output-dir "$@"
	@touch "$@"
