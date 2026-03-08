import { _decorator, Component, EventKeyboard, Input, input, Node } from 'cc'
const { ccclass, property } = _decorator

@ccclass('HeroController')
export class HeroController extends Component {
    private isMoveLeft: boolean = false
    private isMoveRight: boolean = false
    private isJump: boolean = false

    protected onEnable(): void {
        input.on(Input.EventType.KEY_DOWN, this.onKeyDown, this)
        input.on(Input.EventType.KEY_UP, this.onKeyUp, this)
    }

    protected onDisable(): void {
        input.off(Input.EventType.KEY_DOWN, this.onKeyDown, this)
        input.off(Input.EventType.KEY_UP, this.onKeyUp, this)
    }

    update(deltaTime: number) {
        const parent = this.node.getParent()
        if (this.isMoveLeft != this.isMoveRight) {
            parent.setPosition(
                parent.position.x +
                    deltaTime * 100 * (this.isMoveLeft ? -1 : 1),
                parent.position.y
            )
        }
    }

    onKeyDown(event: EventKeyboard) {
        if (event.keyCode === 37) {
            this.isMoveLeft = true
        } else if (event.keyCode === 39) {
            this.isMoveRight = true
        } else if (event.keyCode === 38) {
            this.isJump = true
        }
    }

    onKeyUp(event: EventKeyboard) {
        if (event.keyCode === 37) {
            this.isMoveLeft = false
        } else if (event.keyCode === 39) {
            this.isMoveRight = false
        } else if (event.keyCode === 38) {
            this.isJump = false
        }
    }
}
