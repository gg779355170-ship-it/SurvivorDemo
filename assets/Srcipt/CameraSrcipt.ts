import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('CameraSrcipt')
export class CameraSrcipt extends Component {

    @property(Node) Player: Node = null!

    start() {

    }

    update(deltaTime: number) {
        this.node.setPosition(this.Player.position)
    }
}


