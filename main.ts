controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    bubble.tossBubble()
    bubble.load_bubble()
})
scene.onHitWall(SpriteKind.Bubble, function (sprite, location) {
    bubble.stick_to_wall(sprite, location)
})
controller.right.onEvent(ControllerButtonEvent.Repeated, function () {
    bubble.tilt_angle(bubble.Choice.Right)
})
controller.left.onEvent(ControllerButtonEvent.Repeated, function () {
    bubble.tilt_angle(bubble.Choice.Left)
})
bubble.createBoard()
bubble.load_bubble()
let mySprite = sprites.create(img`
    ................
    ................
    ................
    ................
    ...33333333333..
    ...33333333333..
    ...33333333333..
    ...333f333f333..
    ...33333333333..
    ...33333333333..
    ...33ff33ff333..
    ...333ffff3333..
    ...33333333333..
    ...33333333333..
    ...33333333333..
    ...33333333333..
    ...33333333333..
    ................
    ................
    ................
    `, SpriteKind.Player)
mySprite.top = 102
