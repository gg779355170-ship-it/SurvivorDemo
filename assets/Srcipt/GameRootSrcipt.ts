import { _decorator, color, Color, Component, Graphics, instantiate, Node ,Prefab,v2,v3,tween, Collider2D, Contact2DType, math,Label, ProgressBar, AudioSource} from 'cc';
import { PlayerInfo } from './PlayerData';
const { ccclass, property } = _decorator;

@ccclass('GameRootSrcipt')
export class GameRootSrcipt extends Component {

    @property(Graphics)AttackRange: Graphics = null!

    @property(Node) Bullet: Node = null!
    @property(Node) Flywheel: Node = null!
    @property(Node) enemyRoot: Node = null!

    @property(Prefab) enemyPrefab: Prefab = null!
    @property(Prefab) bulletPrefab: Prefab = null!
    @property(Node) Player: Node = null!
    @property(Prefab) FlywheelPrefab: Prefab = null!
    @property(Prefab) DamageLabel: Prefab = null!
    @property(Node) DamageRoot: Node = null!
    @property(Label) levelLabel: Label = null!
    @property(ProgressBar) ExpBar: ProgressBar = null!
    @property(Label) ackShowLabel: Label = null!
    @property(Label) rollShowLabel: Label = null!

    @property(AudioSource) bulletSound:AudioSource = null!
    @property(AudioSource) rollSound:AudioSource = null!

    AttackRangeNumber:number = 250
    attackCDTime: number = 0
    FlywheelCDTime: number = 0
    
    start() {
        this.DrawPlayerAtkRange()
        this.addColliderEvent()
        this.RandomCreateEnemy()
        this.updateUILabel()

    }

    updateUILabel(){
        this.levelLabel.string = `等级：${PlayerInfo.level}`
        this.ExpBar.progress = PlayerInfo.exp / 100
        this.ackShowLabel.string = `基础伤害：${PlayerInfo.bulletAtk}`
        this.rollShowLabel.string = `飞轮伤害：${PlayerInfo.rollAtk}`
    }

    playerAddExp(exp: number){
        this.updateUILabel()
        PlayerInfo.exp += exp
        if(PlayerInfo.exp > 100){
            PlayerInfo.level += 1
            PlayerInfo.bulletAtk += 1
            PlayerInfo.rollAtk += 2
            PlayerInfo.exp -= 100
            this.updateUILabel()
        }

    }
    RandomCreateEnemy(){
        this.schedule(this.createOneEnemy, 1)
    }

    createOneEnemy(){
        const randomX = math.randomRange(-700,700)
        const randomY = math.randomRange(-500,500)
        const enemy = instantiate(this.enemyPrefab)
        this.enemyRoot.addChild(enemy)
        enemy.setPosition(randomX,randomY)
        return enemy
    }

    //伤害飘字
    showOneAtkLabel(DamageVal: number, ShowX, ShowY){

        const DamagePrefab = instantiate(this.DamageLabel)
        this.DamageRoot.addChild(DamagePrefab)
        DamagePrefab.getComponent(Label).string = `-${DamageVal}`
        DamagePrefab.setPosition(ShowX,ShowY)
        tween(DamagePrefab)
        .by(0.5, {position: v3(0,50,0)})
        .delay(0.2)
        .destroySelf()
        .start()

        return DamagePrefab

    }

    //绘制攻击范围
    DrawPlayerAtkRange(){
        this.AttackRange.circle(0,0, this.AttackRangeNumber)
        this.AttackRange.fillColor = color(127,240,245,30)
        this.AttackRange.fill()
        this.AttackRange.lineWidth = 2
        this.AttackRange.strokeColor = color(150,255,255,150)
        this.AttackRange.stroke()
    }

    addColliderEvent(){

        if(!this.Player) return
        const comp = this.Player.getChildByName('Player').getComponent(Collider2D)
        comp.on(Contact2DType.BEGIN_CONTACT, ()=>{

            console.log('玩家碰撞了')
        },this)
    }
    findInRangeEnemy(){

        let findEnemy = null
        let findMidDistance = 999999

        if(!this.enemyRoot){
            console.warn('enemyRoot为空')
            return null
        }

        const children = this.enemyRoot.children
        for(let i = 0; i < children.length; i++){
            const enemy = children[i]
            const pos = this.Player.getPosition()
            const dis = pos.subtract(enemy.position).length() 
            if(dis < this.AttackRangeNumber){
                if(findMidDistance > dis ){
                    findMidDistance = dis
                    findEnemy = enemy
                }
            }
        }
        return findEnemy
    }

    update(deltaTime: number) {

        if(!this.Player || !this.enemyRoot ) return;
        const findEnemy = this.findInRangeEnemy()
        if(findEnemy){
            this.attackEnemy(findEnemy,deltaTime)
        }
        this.FlywheelAttack(deltaTime)
    }

    FlywheelAttack(deltaTime: number){
        this.FlywheelCDTime -= deltaTime
        if(this.FlywheelCDTime <= 0 ){
            this.FlywheelCDTime = PlayerInfo.rollAtkCD
            this.createOneFlywheel()
        }
    }

    createOneFlywheel(){
        this.rollSound.play()
        const Flywhee = instantiate(this.FlywheelPrefab)
        this.Flywheel.addChild(Flywhee)
        Flywhee.setPosition(this.Player.position)
        return Flywhee
    }

    attackEnemy(findEnemy: Node, deltaTime: number){

        //console.log('attackenemy',findEnemy)
        this.attackCDTime -= deltaTime
        if(this.attackCDTime <= 0 ){
            this.attackCDTime = PlayerInfo.bulletAtkCD
            const bullet = this.createOneBullet()
            this.bulletAttackEnemy(bullet,findEnemy)
        }

    }

    //生成子弹
    createOneBullet(){
        this.bulletSound.play()
        const bullet = instantiate(this.bulletPrefab)
        this.Bullet.addChild(bullet)
        bullet.setPosition(this.Player.position)
        return bullet
    }

    //攻击敌人
    bulletAttackEnemy(bullet: Node, findEnemy: Node){
        const shootDir = v2(
            findEnemy.position.x - bullet.position.x ,
            findEnemy.position.y - bullet.position.y 
        )
        const dir = shootDir.normalize()
        tween(bullet)
        .by(0.5,{ position: v3(dir.x * this.AttackRangeNumber,dir.y * this.AttackRangeNumber)})
        .destroySelf()
        .start()

    }
}


