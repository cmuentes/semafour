import assert from "node:assert/strict"
import { Window } from "happy-dom"

const window = new Window({ url: "http://localhost" })
const style = window.getComputedStyle.bind(window)
Object.assign(globalThis, {
  window,
  document: window.document,
  navigator: window.navigator,
  Node: window.Node,
  Element: window.Element,
  HTMLElement: window.HTMLElement,
  HTMLInputElement: window.HTMLInputElement,
  HTMLTextAreaElement: window.HTMLTextAreaElement,
  SVGElement: window.SVGElement,
  MutationObserver: window.MutationObserver,
  IntersectionObserver: window.IntersectionObserver,
  ResizeObserver: window.ResizeObserver,
  CustomEvent: window.CustomEvent,
  Event: window.Event,
  FocusEvent: window.FocusEvent,
  InputEvent: window.InputEvent,
  KeyboardEvent: window.KeyboardEvent,
  MouseEvent: window.MouseEvent,
  PointerEvent: window.PointerEvent,
  getComputedStyle: style,
  requestAnimationFrame: window.requestAnimationFrame.bind(window),
  cancelAnimationFrame: window.cancelAnimationFrame.bind(window),
})

const { render } = await import("solid-js/web")
const { DropdownMenu } = await import("@kilocode/kilo-ui/dropdown-menu")
const { Tooltip } = await import("@kilocode/kilo-ui/tooltip")
const { IconButton } = await import("@kilocode/kilo-ui/icon-button")
const { Icon } = await import("@kilocode/kilo-ui/icon")

const root = document.createElement("div")
document.body.append(root)

// Exact structure from PromptInput.tsx (mobile server toggle)
const dispose = render(
  () => (
    <div class="prompt-action">
      <DropdownMenu gutter={4} placement="top-end">
        <Tooltip value="Mobile Connection Settings" placement="top" openDelay={0}>
          <DropdownMenu.Trigger
            as={IconButton}
            icon="server"
            variant="ghost"
            size="small"
            aria-label="Open mobile server"
          />
        </Tooltip>
        <DropdownMenu.Portal>
          <DropdownMenu.Content class="prompt-more-menu">
            <DropdownMenu.Item onSelect={() => {}}>
              <Icon name="play" size="small" />
              <DropdownMenu.ItemLabel>Open mobile server</DropdownMenu.ItemLabel>
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu>
    </div>
  ),
  root,
)

const settle = async () => {
  await Promise.resolve()
  await window.happyDOM.waitUntilComplete()
}
await settle()

const html = root.innerHTML
console.log("=== RENDERED DOM ===")
console.log(html)
console.log("=== END DOM ===")

const button = root.querySelector('[data-component="icon-button"]')
assert(button, "icon-button element did not render")
assert(button.getAttribute("data-icon") === "server", `expected data-icon=server, got ${button.getAttribute("data-icon")}`)
const svg = button.querySelector("svg")
assert(svg, "server icon svg did not render inside the button")
console.log("PASS: icon button with server icon rendered")

dispose()
