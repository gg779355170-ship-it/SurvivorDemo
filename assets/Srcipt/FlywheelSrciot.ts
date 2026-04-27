import { _decorator, Component, Node,find } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('FlywheelSrciot')
export class FlywheelSrciot extends Component {

    PlayerNode: Node = null

    start() {

        this.scheduleOnce(()=>{
            this.node.destroy()
        },4)  

        this.PlayerNode = find('Canvas/GameRoot/PlayerRoot')

    }

    //飞轮的旋转跟随
    FlywheelangleAndPos(deltaTime){
        this.node.angle += deltaTime * 200
        if(this.node.angle > 360 ){
            this.node.angle -= 360
        }
        let y = this.PlayerNode.position.y
        this.node.setPosition(this.PlayerNode.position.x,( y +=25 ) );
    }

    update(deltaTime: number) {
        this.FlywheelangleAndPos(deltaTime)
    }
}


