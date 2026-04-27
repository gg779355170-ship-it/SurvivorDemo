import { _decorator, Component, Node ,input, Input, EventKeyboard, KeyCode,v2, Vec2, Animation} from 'cc';
import { PlayerInfo } from './PlayerData';
const { ccclass, property } = _decorator;

@ccclass('PlayerControll')
export class PlayerControll extends Component {


    keyState= {
        w:false,
        s:false,
        a:false,
        d:false
    }

    playeranimcomp: Animation

    start() {

        this.playeranimcomp = this.node.getComponent(Animation)
        this.addKeyEvent()
    }

    addKeyEvent(){
        input.on(Input.EventType.KEY_DOWN,(event: EventKeyboard)=>{

            switch(event.keyCode) {
                case KeyCode.KEY_W: this.keyState.w = true; break;
                case KeyCode.KEY_S: this.keyState.s = true; break;
                case KeyCode.KEY_A:{
                    this.keyState.a = true; 
                    this.node.setScale(1, 1)
                    break;
                } 
                case KeyCode.KEY_D: {
                    this.keyState.d = true; 
                    this.node.setScale(-1, 1)
                    break;
                }
            }
        },this)

        input.on(Input.EventType.KEY_UP,(event: EventKeyboard)=>{
            switch(event.keyCode) {
                case KeyCode.KEY_W: this.keyState.w = false; break;
                case KeyCode.KEY_S: this.keyState.s = false; break;
                case KeyCode.KEY_A: this.keyState.a = false; break;
                case KeyCode.KEY_D: this.keyState.d = false; break;
            }
        },this)
    }

    getDirByState(){
        const dir = v2(0, 0)
        if(this.keyState.w){
            dir.y += 1
        }
        if(this.keyState.s){
            dir.y -= 1
        }
        if(this.keyState.a){
            dir.x -= 1
        }
        if(this.keyState.d){
            dir.x += 1
        }
        return dir

    }

    //判定玩家是否在移动
    getRunState(dir: Vec2){
        return !(dir.x === 0 && dir.y === 0)
    }
    
    update(deltaTime: number) {
        const dir = this.getDirByState()

        const speed: number = PlayerInfo.moveSpeed
        
        const isRun = this.getRunState(dir)
        if(isRun && !this.playeranimcomp.getState('run').isPlaying){
            this.playeranimcomp.play('run')
        }else if(!isRun && !this.playeranimcomp.getState('idle').isPlaying){
            this.playeranimcomp.play('idle')
        }

        const playerDir = dir.normalize().multiplyScalar(speed)
        let x = this.node.position.x
        let y = this.node.position.y
        x += playerDir.x * deltaTime
        y += playerDir.y * deltaTime
        this.node.setPosition(x, y)
    }
}


