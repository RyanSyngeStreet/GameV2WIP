input.onButtonPressed(Button.A, function () {
    item.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.AB, function () {
    item.move(1)
    basic.pause(50)
    item.move(1)
    basic.pause(50)
    item.move(1)
    basic.pause(50)
    item.move(1)
    basic.pause(50)
    item.move(1)
    item.ifOnEdgeBounce()
})
input.onButtonPressed(Button.B, function () {
    item.change(LedSpriteProperty.X, 1)
})
let item: game.LedSprite = null
item = game.createSprite(2, 5)
item.turn(Direction.Right, 270)
